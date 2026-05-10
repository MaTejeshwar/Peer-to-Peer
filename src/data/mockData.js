export const generateMockChargers = (center, count) => {
  const chargers = [];
  const types = ["Level 2 (7kW)", "DC Fast (50kW)", "Tesla Supercharger (150kW)", "Ultra-Fast (350kW)"];
  
  for (let i = 0; i < count; i++) {
    const isAvailable = Math.random() > 0.3; 
    chargers.push({
      id: `chg-${i}-${Date.now()}`,
      name: `Nexus Node ${Math.floor(Math.random() * 900) + 100}`,
      lat: center[0] + (Math.random() - 0.5) * 0.1,
      lng: center[1] + (Math.random() - 0.5) * 0.1,
      type: types[Math.floor(Math.random() * types.length)],
      basePrice: parseFloat((Math.random() * 0.4 + 0.1).toFixed(2)), 
      available: isAvailable,
      bookings: [] 
    });
  }
  return chargers;
};

// Simulated dynamic pricing logic: more expensive during peak hours (4 PM - 9 PM)
export const calculateDynamicPrice = (basePrice, time) => {
  const date = new Date(time);
  const hour = date.getHours();
  
  let multiplier = 1.0;
  if (hour >= 16 && hour <= 21) {
    multiplier = 1.5; // Peak
  } else if (hour >= 0 && hour <= 6) {
    multiplier = 0.8; // Off-peak
  }

  return (basePrice * multiplier).toFixed(2);
};
