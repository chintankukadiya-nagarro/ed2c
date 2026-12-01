import { gql } from "@shopify/hydrogen/customer-account";
import { Link, useNavigation } from "react-router";

import { brandNameFromMatches } from "~/lib/brand";
import { customerAccountContext } from "~/lib/customer-account";
import { formatPrice } from "~/lib/money";

import type { Route } from "./+types/account";

const ORDERS_PAGE_SIZE = 10;

const ACCOUNT_QUERY = gql(`
  query AccountPage($first: Int, $after: String, $last: Int, $before: String) {
    customer {
      firstName
      lastName
      emailAddress {
        emailAddress
      }
      orders(
        first: $first
        after: $after
        last: $last
        before: $before
        sortKey: PROCESSED_AT
        reverse: true
      ) {
        nodes {
          id
          name
          processedAt
          financialStatus
          fulfillmentStatus
          statusPageUrl
          totalPrice {
            amount
            currencyCode
          }
          lineItems(first: 8) {
            pageInfo {
              hasNextPage
            }
            nodes {
              id
              title
              quantity
              variantTitle
              image {
                url
                altText
                width
                height
              }
              totalPrice {
                amount
                currencyCode
              }
            }
          }
          shippingAddress {
            name
            formatted(withName: false)
          }
        }
        pageInfo {
          hasNextPage
          hasPreviousPage
          startCursor
          endCursor
        }
      }
    }
  }
`);

const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });

const buttonClass =
  "rounded-button focus-visible:outline-accent inline-flex h-11 items-center justify-center px-5 text-sm font-medium no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 motion-safe:transition-[color,background-color,border-color,transform] motion-safe:active:scale-[0.97]";

export function meta({ matches }: Route.MetaArgs) {
  return [{ title: `Account · ${brandNameFromMatches(matches)}` }];
}

export async function loader({ context, request }: Route.LoaderArgs) {
  const customerAccount = context.get(customerAccountContext);
  if (!customerAccount) return { status: "unavailable" } as const;

  const { client, session, sessionManager, requestContext } = customerAccount;
  // Reading the token marks the response as personalized, so it is never cached.
  const accessToken = await session.getOrRefreshAccessToken(sessionManager, requestContext);
  const searchParams = new URL(request.url).searchParams;
  if (!accessToken) {
    return { status: "signed-out", loginFailed: searchParams.get("login") === "failed" } as const;
  }

  const before = searchParams.get("before");
  const variables = before
    ? { last: ORDERS_PAGE_SIZE, before }
    : { first: ORDERS_PAGE_SIZE, after: searchParams.get("after") };

  try {
    const { data, errors } = await client.graphql(ACCOUNT_QUERY, { accessToken, variables });
    if (errors || !data.customer) {
      return { status: "error", message: errors?.[0]?.message ?? "Customer not found." } as const;
    }
    return { status: "signed-in", customer: data.customer } as const;
  } catch {
    return {
      status: "error",
      message: "We couldn't load your account. Try again later.",
    } as const;
  }
}

export default function AccountRoute({ loaderData }: Route.ComponentProps) {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="max-w-page px-margin mx-auto w-full flex-1 py-12"
    >
      <h1 className="type-display text-on-surface mb-8">Account</h1>
      {loaderData.status === "unavailable" ? <Unavailable /> : null}
      {loaderData.status === "signed-out" ? <SignIn loginFailed={loaderData.loginFailed} /> : null}
      {loaderData.status === "error" ? (
        <>
          <p role="alert" className="border-border bg-surface-secondary rounded border p-4">
            {loaderData.message}
          </p>
          <LogoutForm />
        </>
      ) : null}
      {loaderData.status === "signed-in" ? <Customer customer={loaderData.customer} /> : null}
    </main>
  );
}

function Unavailable() {
  return (
    <section className="border-border rounded border p-8" aria-labelledby="unavailable-heading">
      <h2 id="unavailable-heading" className="type-heading-md text-on-surface mb-3">
        Customer Accounts aren&apos;t set up
      </h2>
      <p className="text-on-surface-secondary max-w-xl">
        Customer Accounts need a real store, <code>SHOP_ID</code>,{" "}
        <code>PUBLIC_CUSTOMER_ACCOUNT_API_CLIENT_ID</code>, <code>SESSION_SECRET</code>, and HTTPS
        (use <code>npm run dev:https</code> locally).
      </p>
    </section>
  );
}

function SignIn({ loginFailed }: { loginFailed: boolean }) {
  return (
    <section
      className="border-border rounded-card mx-auto max-w-lg border p-8"
      aria-labelledby="sign-in-heading"
    >
      <h2 id="sign-in-heading" className="type-heading-md text-on-surface mb-3">
        Sign in
      </h2>
      <p className="text-on-surface-secondary mb-6">
        Sign in to see the orders placed on this site.
      </p>
      {loginFailed ? (
        <p role="alert" className="border-border bg-surface-secondary mb-6 rounded border p-4">
          We couldn&apos;t sign you in. Try again.
        </p>
      ) : null}
      {/* A plain <a>: the OAuth redirect needs a full page navigation. */}
      <a href="/account/login" className={`button-primary ${buttonClass}`}>
        Sign in
      </a>
    </section>
  );
}

function LogoutForm() {
  // A plain <form>: the logout redirect needs a full page navigation.
  return (
    <form method="post" action="/account/logout-everywhere" className="mt-6">
      <button type="submit" className={`button-outline cursor-pointer ${buttonClass}`}>
        Sign out of every site
      </button>
    </form>
  );
}

type Customer = Extract<Route.ComponentProps["loaderData"], { status: "signed-in" }>["customer"];

function Customer({ customer }: { customer: Customer }) {
  const name = [customer.firstName, customer.lastName].filter(Boolean).join(" ");

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[18rem_1fr]">
      <section className="border-border rounded-card border p-6" aria-labelledby="profile-heading">
        <h2 id="profile-heading" className="type-heading-md text-on-surface">
          {name || "Your account"}
        </h2>
        {customer.emailAddress?.emailAddress ? (
          <p className="text-on-surface-secondary mt-2 break-all">{customer.emailAddress.emailAddress}</p>
        ) : null}
        <LogoutForm />
      </section>
      <Orders orders={customer.orders} />
    </div>
  );
}

function Orders({ orders }: { orders: Customer["orders"] }) {
  const navigation = useNavigation();
  const isPaging = navigation.state === "loading" && navigation.location?.pathname === "/account";
  const { pageInfo } = orders;

  return (
    <section aria-labelledby="orders-heading">
      <h2 id="orders-heading" className="type-heading-md text-on-surface mb-4">
        Orders
      </h2>
      {orders.nodes.length === 0 ? (
        <div className="border-border rounded-card border p-8">
          <p className="text-on-surface font-medium">You haven&apos;t placed any orders yet.</p>
          <Link to="/" className={`button-primary mt-6 ${buttonClass}`}>
            Start shopping
          </Link>
        </div>
      ) : (
        <ul role="list" aria-busy={isPaging} className={`grid gap-4 ${isPaging ? "opacity-50" : ""}`}>
          {orders.nodes.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </ul>
      )}
      {pageInfo.hasPreviousPage || pageInfo.hasNextPage ? (
        <nav aria-label="Orders pagination" className="mt-6 flex justify-between gap-4">
          {pageInfo.hasPreviousPage && pageInfo.startCursor ? (
            <Link
              to={`?before=${encodeURIComponent(pageInfo.startCursor)}`}
              preventScrollReset
              className={`button-outline ${buttonClass}`}
            >
              Newer orders
            </Link>
          ) : (
            <span />
          )}
          {pageInfo.hasNextPage && pageInfo.endCursor ? (
            <Link
              to={`?after=${encodeURIComponent(pageInfo.endCursor)}`}
              preventScrollReset
              className={`button-outline ${buttonClass}`}
            >
              Older orders
            </Link>
          ) : null}
        </nav>
      ) : null}
    </section>
  );
}

type AccountOrder = Customer["orders"]["nodes"][number];

function OrderCard({ order }: { order: AccountOrder }) {
  const hasMoreItems = order.lineItems.pageInfo.hasNextPage;
  const payment = formatStatus(order.financialStatus);
  const fulfillment = formatStatus(order.fulfillmentStatus);
  const address = order.shippingAddress;

  return (
    <li className="border-border rounded-card border p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-on-surface font-medium">Order {order.name}</h3>
          <time dateTime={order.processedAt} className="text-on-surface-secondary mt-1 block text-sm">
            {dateFormat.format(new Date(order.processedAt))}
          </time>
          <p className="mt-3 flex flex-wrap gap-2">
            {payment ? <StatusLabel>{payment}</StatusLabel> : null}
            {fulfillment ? <StatusLabel>{fulfillment}</StatusLabel> : null}
          </p>
        </div>
        <p className="text-on-surface font-medium">{formatPrice(order.totalPrice)}</p>
      </div>
      <ul role="list" className="mt-5 grid gap-4">
        {order.lineItems.nodes.map((item) => (
          <li key={item.id} className="flex gap-3">
            {item.image ? (
              <img
                src={item.image.url}
                alt={item.image.altText ?? ""}
                width={64}
                height={64}
                className="bg-surface-secondary size-16 shrink-0 object-cover"
              />
            ) : (
              <span className="bg-surface-secondary size-16 shrink-0" aria-hidden="true" />
            )}
            <span className="min-w-0 flex-1">
              <span className="text-on-surface block font-medium">{item.title}</span>
              {item.variantTitle ? (
                <span className="text-on-surface-secondary block text-sm">{item.variantTitle}</span>
              ) : null}
              <span className="text-on-surface-secondary block text-sm">Qty {item.quantity}</span>
            </span>
            {item.totalPrice ? (
              <span className="text-on-surface text-sm font-medium">{formatPrice(item.totalPrice)}</span>
            ) : null}
          </li>
        ))}
      </ul>
      {hasMoreItems ? (
        <p className="text-on-surface-secondary mt-4 text-sm">More items in this order</p>
      ) : null}
      {address ? (
        <p className="text-on-surface-secondary mt-4 text-sm">
          <span className="text-on-surface block font-medium">Ships to</span>
          {address.name ? <span className="mt-1 block">{address.name}</span> : null}
          {address.formatted.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
      ) : null}
      <a
        href={order.statusPageUrl}
        className={`button-outline mt-5 ${buttonClass}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        View order
      </a>
    </li>
  );
}

function StatusLabel({ children }: { children: string }) {
  return (
    <span className="border-border text-on-surface rounded-full border px-2.5 py-1 text-xs">{children}</span>
  );
}

function formatStatus(status: string | null | undefined) {
  if (!status) return "";
  const text = status.toLowerCase().replaceAll("_", " ");
  return text.charAt(0).toUpperCase() + text.slice(1);
}
