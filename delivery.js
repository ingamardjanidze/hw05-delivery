// delivery.js - Calculates delivery fee and free-delivery status for an order.
// Rules: Free delivery for members or orders >= 50; otherwise 3 + 0.5 per km.

// data
const orderTotal = 42;
const distanceKm = 6;
const isMember = false;

// calculation
const baseFee = 3;
const perKmRate = 0.5;
const freeDeliveryThreshold = 50;
const calculatedFee = baseFee + distanceKm * perKmRate;

// decision
let deliveryFee;
let deliveryStatus;

if (isMember || orderTotal >= freeDeliveryThreshold) {
  deliveryFee = 0;
  deliveryStatus = "უფასო მიტანა";
} else {
  deliveryFee = calculatedFee;
  deliveryStatus = `მიტანის საფასური: ${deliveryFee} ლარი`;
}

const grandTotal = orderTotal + deliveryFee;

// result
const summary = `შეკვეთის ჯამი: ${orderTotal} ლარი, მანძილი: ${distanceKm} კმ, წევრი: ${isMember ? "კი" : "არა"} -> ${deliveryStatus} (სულ გადასახდელი: ${grandTotal} ლარი).`;
console.log(summary);