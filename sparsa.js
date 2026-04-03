const express = require("express");
const app = express();

app.use(express.json());


const products = [
  {
    external_id: "prod_001",
    name: "ServoDrive X1",
    category: "Servo Motors",
    attributes: { power_kw: 1.5, torque_nm: 4.8, voltage_v: 400, frame_size: "80mm", ip_rating: "IP65" },
    metadata: { efficiency_class: "IE4", cooling: "Natural", weight_kg: 5.2 },
  },
  {
    external_id: "prod_002",
    name: "TractionMaster Lift-7",
    category: "Elevator Motors",
    attributes: { power_kw: 7.5, torque_nm: 50.0, voltage_v: 400, frame_size: "160mm", ip_rating: "IP54" },
    metadata: { efficiency_class: "IE3", cooling: "Fan-Cooled", weight_kg: 45.0 },
  },
  {
    external_id: "prod_003",
    name: "HighTorque HT-15",
    category: "Industrial Gearmotors",
    attributes: { power_kw: 15.0, torque_nm: 120.0, voltage_v: 440, frame_size: "200mm", ip_rating: "IP55" },
    metadata: { efficiency_class: "IE3", cooling: "Forced-Air", weight_kg: 98.0 },
  },
  {
    external_id: "prod_004",
    name: "EcoCompact 0.75",
    category: "General Purpose",
    attributes: { power_kw: 0.75, torque_nm: 2.4, voltage_v: 230, frame_size: "71mm", ip_rating: "IP55" },
    metadata: { efficiency_class: "IE2", cooling: "Natural", weight_kg: 8.5 },
  },
  {
    external_id: "prod_005",
    name: "SpindleFast 12K",
    category: "CNC Spindles",
    attributes: { power_kw: 11.0, torque_nm: 35.0, voltage_v: 400, frame_size: "130mm", ip_rating: "IP67" },
    metadata: { efficiency_class: "IE4", cooling: "Liquid", weight_kg: 32.0 },
  },
  {
    external_id: "prod_006",
    name: "Washdown Pro 2.2",
    category: "Food & Beverage",
    attributes: { power_kw: 2.2, torque_nm: 14.0, voltage_v: 400, frame_size: "90mm", ip_rating: "IP69K" },
    metadata: { efficiency_class: "IE3", cooling: "Natural", weight_kg: 18.0 },
  },
  {
    external_id: "prod_007",
    name: "DCMobile 48V",
    category: "AGV Drives",
    attributes: { power_kw: 1.2, torque_nm: 20.0, voltage_v: 48, frame_size: "100mm", ip_rating: "IP65" },
    metadata: { efficiency_class: "n/a", cooling: "Natural", weight_kg: 6.8 },
  },
  {
    external_id: "prod_008",
    name: "HeavyHoist H25",
    category: "Crane Motors",
    attributes: { power_kw: 25.0, torque_nm: 310.0, voltage_v: 400, frame_size: "225mm", ip_rating: "IP55" },
    metadata: { efficiency_class: "IE3", cooling: "External Fan", weight_kg: 145.0 },
  },
  {
    external_id: "prod_009",
    name: "MilliServo 400",
    category: "Precision Robotics",
    attributes: { power_kw: 0.4, torque_nm: 1.27, voltage_v: 200, frame_size: "60mm", ip_rating: "IP65" },
    metadata: { efficiency_class: "IE4", cooling: "Natural", weight_kg: 1.5 },
  },
  {
    external_id: "prod_010",
    name: "BlastShield Ex-5",
    category: "Hazardous Area",
    attributes: { power_kw: 5.5, torque_nm: 35.0, voltage_v: 400, frame_size: "132mm", ip_rating: "IP66" },
    metadata: { efficiency_class: "IE3", cooling: "Fan-Cooled", weight_kg: 55.0 },
  },
];

const machines = [
  { external_id: "mach_101", name: "Assembly Line Alpha - Station 1", type: "Conveyor", product_ref: "prod_004", specs: { load_capacity: "500kg", voltage_req: "230V", criticality: "High" } },
  { external_id: "mach_102", name: "Heavy Duty Freight Lift A", type: "Elevator", product_ref: "prod_002", specs: { max_floors: 12, speed: "1.5m/s", safety_class: "SIL3" } },
  { external_id: "mach_103", name: "Precision Milling Center 5-Axis", type: "CNC Machine", product_ref: "prod_005", specs: { spindle_speed: "12000rpm", precision: "0.001mm", tool_changer: "Automatic" } },
  { external_id: "mach_104", name: "Milk Bottling Line - Rotator", type: "Packaging", product_ref: "prod_006", specs: { washdown_freq: "Daily", bottles_per_min: 200, material: "Stainless Steel" } },
  { external_id: "mach_105", name: "Warehouse AGV - Unit 42", type: "Mobile Robot", product_ref: "prod_007", specs: { battery_type: "Li-ion", payload: "1200kg", navigation: "Lidar" } },
  { external_id: "mach_106", name: "Main Gantry Crane - Bay 3", type: "Hoist", product_ref: "prod_008", specs: { span: "25m", lift_height: "15m", duty_cycle: "S4" } },
  { external_id: "mach_107", name: "Pick-and-Place Robotic Cell", type: "Robotics", product_ref: "prod_009", specs: { cycle_time: "0.5s", reach: "600mm", axes: 6 } },
  { external_id: "mach_108", name: "High-Speed Lathe - Station 4", type: "CNC Machine", product_ref: "prod_005", specs: { swing_diameter: "400mm", bed_length: "1000mm", chuck_size: "8-inch" } },
  { external_id: "mach_109", name: "Chemical Mixer - Zone 1 (Ex)", type: "Industrial Mixer", product_ref: "prod_010", specs: { ex_zone: "Zone 1", capacity: "5000L", viscosity_max: "10000cP" } },
  { external_id: "mach_110", name: "Packaging Sealer - Line 2", type: "Packaging", product_ref: "prod_001", specs: { seal_temp: "180°C", film_width: "400mm", pressure: "6-bar" } },
];


app.get("/product/:product_ref", (req, res) => {
  try {
    const { product_ref } = req.params;

    const product = products.find((p) => p.external_id === product_ref);

    if (!product) {
      return res.status(404).json({ message: `Product '${product_ref}' not found` });
    }

    const relatedMachines = machines.filter((m) => m.product_ref === product_ref);

    res.json({
      product,
      machines: relatedMachines,
      total_machines: relatedMachines.length,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Test it: http://localhost:${PORT}/product/prod_003`);
});