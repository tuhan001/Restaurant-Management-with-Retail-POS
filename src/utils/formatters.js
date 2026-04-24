export function formatCurrency(value) {
  return new Intl.NumberFormat('en-BD', {
    style: 'currency',
    currency: 'BDT',
    minimumFractionDigits: 2,
  }).format(Number(value) || 0);
}

export function formatDateTime(value) {
  return new Intl.DateTimeFormat('en-BD', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value));
}

function escapeHtml(value = '') {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function buildInvoiceText(order) {
  const restaurant = order.restaurantSnapshot ?? {};
  const divider = '-'.repeat(48);
  const branches =
    restaurant.branches?.length > 0
      ? `Branches: ${restaurant.branches.join(', ')}`
      : 'Branches: Not provided';

  const lineItems = order.items
    .map(
      (item) =>
        `${item.name} | Qty ${item.quantity} | ${formatCurrency(item.price)} | ${formatCurrency(item.lineTotal)}`
    )
    .join('\n');

  return [
    restaurant.name ?? 'Restaurant POS',
    restaurant.address ?? 'Address not provided',
    `Phone: ${restaurant.phone ?? 'Not provided'}`,
    branches,
    divider,
    `Invoice ID: ${order.id}`,
    `Date: ${formatDateTime(order.createdAt)}`,
    `Customer: ${order.customer.name}`,
    `Phone: ${order.customer.phone}`,
    `Table: ${order.customer.tableNumber}`,
    `Seat: ${order.customer.seatNumber}`,
    divider,
    lineItems,
    divider,
    `Subtotal: ${formatCurrency(order.subtotal)}`,
    `Total: ${formatCurrency(order.total)}`,
  ].join('\n');
}

export function buildInvoiceHtml(order) {
  const restaurant = order.restaurantSnapshot ?? {};
  const branchLine =
    restaurant.branches?.length > 0 ? escapeHtml(restaurant.branches.join(', ')) : 'Not provided';
  const itemRows = order.items
    .map(
      (item) => `
        <tr>
          <td>${escapeHtml(item.name)}</td>
          <td>${escapeHtml(item.category)}</td>
          <td>${item.quantity}</td>
          <td>${escapeHtml(formatCurrency(item.price))}</td>
          <td>${escapeHtml(formatCurrency(item.lineTotal))}</td>
        </tr>
      `
    )
    .join('');

  return `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <title>Invoice ${escapeHtml(order.id)}</title>
        <style>
          body {
            margin: 24px;
            font-family: 'Trebuchet MS', 'Lucida Sans Unicode', sans-serif;
            color: #182335;
          }
          .header {
            display: flex;
            justify-content: space-between;
            gap: 24px;
            margin-bottom: 20px;
          }
          .logo {
            width: 96px;
            height: 96px;
            object-fit: cover;
            border-radius: 16px;
            border: 1px solid rgba(24, 35, 53, 0.12);
          }
          .title {
            margin: 0 0 8px;
            font-size: 28px;
          }
          .meta,
          .customer {
            margin-bottom: 20px;
            padding: 16px;
            background: #f6f8fc;
            border-radius: 14px;
          }
          table {
            width: 100%;
            border-collapse: collapse;
          }
          th,
          td {
            padding: 12px;
            border-bottom: 1px solid rgba(24, 35, 53, 0.12);
            text-align: left;
          }
          .totals {
            margin-top: 16px;
            display: flex;
            justify-content: flex-end;
          }
          .totals-box {
            min-width: 240px;
            padding: 16px;
            background: #fff3e9;
            border-radius: 14px;
          }
        </style>
      </head>
      <body>
        <section class="header">
          <div>
            <h1 class="title">${escapeHtml(restaurant.name ?? 'Restaurant POS')}</h1>
            <div>${escapeHtml(restaurant.address ?? 'Address not provided')}</div>
            <div>Phone: ${escapeHtml(restaurant.phone ?? 'Not provided')}</div>
            <div>Branches: ${branchLine}</div>
          </div>
          ${
            restaurant.logo
              ? `<img class="logo" src="${restaurant.logo}" alt="${escapeHtml(restaurant.name ?? 'Restaurant logo')}" />`
              : ''
          }
        </section>

        <section class="meta">
          <div><strong>Invoice ID:</strong> ${escapeHtml(order.id)}</div>
          <div><strong>Date:</strong> ${escapeHtml(formatDateTime(order.createdAt))}</div>
          <div><strong>Status:</strong> ${escapeHtml(order.status)}</div>
        </section>

        <section class="customer">
          <div><strong>Customer:</strong> ${escapeHtml(order.customer.name)}</div>
          <div><strong>Phone:</strong> ${escapeHtml(order.customer.phone)}</div>
          <div><strong>Table:</strong> ${escapeHtml(order.customer.tableNumber)}</div>
          <div><strong>Seat:</strong> ${escapeHtml(order.customer.seatNumber)}</div>
        </section>

        <table>
          <thead>
            <tr>
              <th>Item</th>
              <th>Category</th>
              <th>Qty</th>
              <th>Unit Price</th>
              <th>Line Total</th>
            </tr>
          </thead>
          <tbody>${itemRows}</tbody>
        </table>

        <section class="totals">
          <div class="totals-box">
            <div><strong>Subtotal:</strong> ${escapeHtml(formatCurrency(order.subtotal))}</div>
            <div style="margin-top: 8px;"><strong>Total:</strong> ${escapeHtml(
              formatCurrency(order.total)
            )}</div>
          </div>
        </section>
      </body>
    </html>
  `;
}
