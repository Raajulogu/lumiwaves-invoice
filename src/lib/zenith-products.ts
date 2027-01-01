export interface ZenithProduct {
  id: string;
  srNo: number;
  category: string;
  name: string;
  modelNo: string;
  price: number | null;
  priceNote?: string;
}

export const ZENITH_CATEGORY_NOTES: Record<string, string> = {
  "TITAN Zigbee Smart Switch Series":
    "5 Years Warranty* • Aluminium Extra: 2M +₹750 | 4M +₹1,200 | 6/8M +₹1,800 • Custom Icons: Extra Charges",
  "LXR Touch Switch Series":
    "Smart Touch Switch Panels (2M / 4M / 6-8M / 12M)",
  "Zigbee + WiFi Retrofit Modules & Relay":
    "3 Years Warranty* • WiFi Version: -₹280 Discount",
  Gateways: "3 Years Warranty*",
  Screens: "2 Years Warranty*",
  "Sensors, Wireless Switches & Knob": "3 Years Warranty*",
  "Digital Door Locks — Essential Series":
    "2 Years Warranty* • SS304 Mortise 6068 • 3200mAh Battery (5000mAh Upgrade +₹299)",
  "Digital Door Locks — Imperial Series": "3 Years Warranty*",
  "Cabinet & Wardrobe Locks": "2 Years Warranty*",
  "Camera & Video Door Phone": "3 Years Warranty*",
  "Hotel Automation": "2 Years Warranty* • Lead Time 40–60 days",
  "Smart Motorized Curtain Solutions":
    "Apple HomeKit Compatible • 3 Years Warranty*",
  "Lighting — COB & Panel LED Drivers":
    "Apple HomeKit Compatible • 3 Years Warranty*",
  "Smart LED Strip Light Modules": "2 Years Warranty*",
  "LED Controllers": "Apple HomeKit Compatible • 2 Years Warranty*",
  "Power Supply": "1 Year Warranty*",
  "Zigbee Smart Down Lights & Panel Lights": "2 Years Warranty*",
  "Surface Downlights": "2 Years Warranty*",
  "Zigbee Smart Spot Lights — Surface": "2 Years Warranty*",
  "Concealed Anti-Glare Spot Lights": "2 Years Warranty*",
  "Concealed Spot Lights": "2 Years Warranty*",
  "Laser Linear Spot Lights": "2 Years Warranty*",
  "Extra Accessories": "Demo stands, replacements & extra glass/bezel",
};

export const ZENITH_PRODUCTS: ZenithProduct[] = [
  // Switches And Control — TITAN Zigbee Smart Switch Series
  { id: "zn-1", srNo: 1, category: "TITAN Zigbee Smart Switch Series", name: "Only Socket 2M (Pc Only)", modelNo: "PN-TN-2M (SK)", price: 1655 },
  { id: "zn-2", srNo: 2, category: "TITAN Zigbee Smart Switch Series", name: "Only Knob (2 Light Group + 3 Scenes) 2M (Pc Only)", modelNo: "PN-TN-2M (K)", price: 5411 },
  { id: "zn-3", srNo: 3, category: "TITAN Zigbee Smart Switch Series", name: "6 Switch Panel (4L+6S) 2M Horizontal Only", modelNo: "PN-TN-2M (6S)", price: 3909 },
  { id: "zn-4", srNo: 4, category: "TITAN Zigbee Smart Switch Series", name: "4 Switch + Socket (4L / 1L+1F)", modelNo: "PN-TN-4M (4S+SK)", price: 5887 },
  { id: "zn-5", srNo: 5, category: "TITAN Zigbee Smart Switch Series", name: "6 Switch + Socket (4L+2S / 1L+1F+2S)", modelNo: "PN-TN-4M (6S+SK)", price: 6083 },
  { id: "zn-6", srNo: 6, category: "TITAN Zigbee Smart Switch Series", name: "Knob + 4 Switch + Socket (4L / 1L+1F)", modelNo: "PN-TN-4M (K+SK)", price: 6604 },
  { id: "zn-7", srNo: 7, category: "TITAN Zigbee Smart Switch Series", name: "8 Switch Panel (4L+4S / 1L+1F+4S)", modelNo: "PN-TN-4M (4S+4S)", price: 6898 },
  { id: "zn-8", srNo: 8, category: "TITAN Zigbee Smart Switch Series", name: "10 Switch Panel (4L+6S / 1L+1F+6S)", modelNo: "PN-TN-4M (4S+6S)", price: 7094 },
  { id: "zn-9", srNo: 9, category: "TITAN Zigbee Smart Switch Series", name: "12 Switch Panel (4L+8S / 1L+1F+8S)", modelNo: "PN-TN-4M (6S+6S)", price: 7290 },
  { id: "zn-10", srNo: 10, category: "TITAN Zigbee Smart Switch Series", name: "Knob + 8 Switch (4L+4S / 1L+1F+4S)", modelNo: "PN-TN-4M (K+4S)", price: 7619 },
  { id: "zn-11", srNo: 11, category: "TITAN Zigbee Smart Switch Series", name: "Knob + 10 Switch (4L+6S / 1L+1F+6S)", modelNo: "PN-TN-4M (K+6S)", price: 7815 },
  { id: "zn-12", srNo: 12, category: "TITAN Zigbee Smart Switch Series", name: "8 Switch + Socket (10L / 7L+1F)", modelNo: "PN-TN-6/8M (4S+4S+SK)", price: 10804 },
  { id: "zn-13", srNo: 13, category: "TITAN Zigbee Smart Switch Series", name: "10 Switch + Socket (10L / 7L+1F)", modelNo: "PN-TN-6/8M (4S+6S+SK)", price: 11000 },
  { id: "zn-14", srNo: 14, category: "TITAN Zigbee Smart Switch Series", name: "12 Switch + Socket (10L+2S / 7L+1F+2S)", modelNo: "PN-TN-6/8M (6S+6S+SK)", price: 11196 },
  { id: "zn-15", srNo: 15, category: "TITAN Zigbee Smart Switch Series", name: "Knob + 8 Switch + Socket (10L / 7L+1F)", modelNo: "PN-TN-6/8M (K+4S+SK)", price: 11522 },
  { id: "zn-16", srNo: 16, category: "TITAN Zigbee Smart Switch Series", name: "Knob + 10 Switch + Socket (10L/ 7L+1F)", modelNo: "PN-TN-6/8M (K+6S+SK)", price: 11718 },
  { id: "zn-17", srNo: 17, category: "TITAN Zigbee Smart Switch Series", name: "12 Switch Panel (10L+2S / 7L+1F+2S)", modelNo: "PN-TN-6/8M (4S+4S+4S)", price: 11816 },
  { id: "zn-18", srNo: 18, category: "TITAN Zigbee Smart Switch Series", name: "14 Switch Panel (10L+4S / 7L+1F+4S)", modelNo: "PN-TN-6/8M (4S+4S+6S)", price: 12012 },
  { id: "zn-20", srNo: 20, category: "TITAN Zigbee Smart Switch Series", name: "18 Switch Panel (10L+8S / 7L+1F+8S)", modelNo: "PN-TN-6/8M (6S+6S+6S)", price: 12404 },
  { id: "zn-21", srNo: 21, category: "TITAN Zigbee Smart Switch Series", name: "Knob + 12 Switch (10L+2S / 7L+1F+2S)", modelNo: "PN-TN-6/8M (K+4S+4S)", price: 12537 },
  { id: "zn-22", srNo: 22, category: "TITAN Zigbee Smart Switch Series", name: "Knob + 14 Switch (10L+4S / 7L+1F+4S)", modelNo: "PN-TN-6/8M (K+4S+6S)", price: 12729 },
  { id: "zn-23", srNo: 23, category: "TITAN Zigbee Smart Switch Series", name: "Knob + 16 Switch (10L+6S / 7L+1F+6S)", modelNo: "PN-TN-6/8M (K+6S+6S)", price: 12925 },

  // LXR Touch Switch Series
  { id: "zn-25", srNo: 25, category: "LXR Touch Switch Series", name: "4Inch tuya Screen + 4 Touch + Socket (Flat Bezel) - 6M", modelNo: "PN-LXR-6M(4Inch Scr+4+0+0+1U-FB)", price: 20097 },
  { id: "zn-26", srNo: 26, category: "LXR Touch Switch Series", name: "Only Socket - 2M - Bezel Less Glass", modelNo: "PN-LXR-2M (0+0+0+1U-BL)", price: 969 },
  { id: "zn-27", srNo: 27, category: "LXR Touch Switch Series", name: "4 Switch - 2M", modelNo: "PN-LXR-2M (4+0+0+0U)", price: 3370 },
  { id: "zn-28", srNo: 28, category: "LXR Touch Switch Series", name: "2 Switch + 1 Curtain - 2M", modelNo: "PN-LXR-2M (2+0+1+0U)", price: 3370 },
  { id: "zn-29", srNo: 29, category: "LXR Touch Switch Series", name: "2 Curtain - 2M", modelNo: "PN-LXR-2M (0+0+2+0U)", price: 3370 },
  { id: "zn-30", srNo: 30, category: "LXR Touch Switch Series", name: "2 Switch + 1 Fan - 2M", modelNo: "PN-LXR-2M (2+1+0+0U)", price: 3535 },
  { id: "zn-31", srNo: 31, category: "LXR Touch Switch Series", name: "1 Fan + 1 Curtain - 2M", modelNo: "PN-LXR-2M (0+1+1+0U)", price: 3535 },
  { id: "zn-32", srNo: 32, category: "LXR Touch Switch Series", name: "8 Switch - 4M", modelNo: "PN-LXR-4M (8+0+0+0U)", price: 4385 },
  { id: "zn-33", srNo: 33, category: "LXR Touch Switch Series", name: "6 Switch + 1 Curtain - 4M", modelNo: "PN-LXR-4M (6+0+1+0U)", price: 4385 },
  { id: "zn-34", srNo: 34, category: "LXR Touch Switch Series", name: "4 Switch + 2 Curtain - 4M", modelNo: "PN-LXR-4M (4+0+2+0U)", price: 4385 },
  { id: "zn-35", srNo: 35, category: "LXR Touch Switch Series", name: "6 Switch + 1 Fan - 4M", modelNo: "PN-LXR-4M (6+1+0+0U)", price: 4550 },
  { id: "zn-36", srNo: 36, category: "LXR Touch Switch Series", name: "4 Switch + 1 Fan + 1 Curtain - 4M", modelNo: "PN-LXR-4M (4+1+1+0U)", price: 4550 },
  { id: "zn-37", srNo: 37, category: "LXR Touch Switch Series", name: "2 Switch + 1 Fan + 2 Curtain - 4M", modelNo: "PN-LXR-4M (2+1+2+0U)", price: 4550 },
  { id: "zn-38", srNo: 38, category: "LXR Touch Switch Series", name: "4 Switch + 2 Fan - 4M", modelNo: "PN-LXR-4M (4+2+0+0U)", price: 4777 },
  { id: "zn-39", srNo: 39, category: "LXR Touch Switch Series", name: "2 Switch + 2 Fan + 1 Curtain - 4M", modelNo: "PN-LXR-4M (2+2+1+0U)", price: 4777 },
  { id: "zn-40", srNo: 40, category: "LXR Touch Switch Series", name: "2 Fan + 2 Curtain - 4M", modelNo: "PN-LXR-4M (0+2+2+0U)", price: 4777 },
  { id: "zn-41", srNo: 41, category: "LXR Touch Switch Series", name: "4 Switch + Socket - 4M", modelNo: "PN-LXR-4M (4+0+0+1U) | PN-LXR-4M (4+0+0+1UL)", price: 4319 },
  { id: "zn-42", srNo: 42, category: "LXR Touch Switch Series", name: "2 Switch + 1 Curtain + Socket - 4M", modelNo: "PN-LXR-4M (2+0+1+1U) | PN-LXR-4M (2+0+1+1UL)", price: 4319 },
  { id: "zn-43", srNo: 43, category: "LXR Touch Switch Series", name: "2 Curtain + Socket - 4M", modelNo: "PN-LXR-4M (0+0+2+1U) | 4M (0+0+2+1UL)", price: 4319 },
  { id: "zn-44", srNo: 44, category: "LXR Touch Switch Series", name: "2 Switch + 1 Fan + Socket - 4M", modelNo: "PN-LXR-4M (2+1+0+1U) | 4M (2+1+0+1UL)", price: 4483 },
  { id: "zn-45", srNo: 45, category: "LXR Touch Switch Series", name: "1 Fan + 1 Curtain + Socket - 4M", modelNo: "PN-LXR-4M (0+1+1+1U) | PN-LXR-4M (0+1+1+1UL)", price: 4483 },
  { id: "zn-46", srNo: 46, category: "LXR Touch Switch Series", name: "10 Switch - 6/8M", modelNo: "PN-LXR-6/8M (10+0+0+0)", price: 5876 },
  { id: "zn-47", srNo: 47, category: "LXR Touch Switch Series", name: "8 Switch + 1 Curtain - 6/8M", modelNo: "PN-LXR-6/8M (8+0+1+0)", price: 5876 },
  { id: "zn-48", srNo: 48, category: "LXR Touch Switch Series", name: "6 Switch + 2 Curtain - 6/8M", modelNo: "PN-LXR-6/8M (6+0+2+0)", price: 5876 },
  { id: "zn-49", srNo: 49, category: "LXR Touch Switch Series", name: "8 Switch + 1 Fan - 6/8M", modelNo: "PN-LXR-6/8M (8+1+0+0)", price: 5876 },
  { id: "zn-50", srNo: 50, category: "LXR Touch Switch Series", name: "6 Switch + 1 Fan + 1 Curtain - 6/8M", modelNo: "PN-LXR-6/8M (6+1+1+0)", price: 5876 },
  { id: "zn-51", srNo: 51, category: "LXR Touch Switch Series", name: "4 Switch + 1 Fan + 2 Curtain - 6/8M", modelNo: "PN-LXR-6/8M (4+1+2+0)", price: 5876 },
  { id: "zn-52", srNo: 52, category: "LXR Touch Switch Series", name: "6 Switch + 2 Fan - 6/8M", modelNo: "PN-LXR-6/8M (6+2+0+0)", price: 5876 },
  { id: "zn-53", srNo: 53, category: "LXR Touch Switch Series", name: "4 Switch + 2 Fan + 1 Curtain - 6/8M", modelNo: "PN-LXR-6/8M (4+2+1+0)", price: 5876 },
  { id: "zn-54", srNo: 54, category: "LXR Touch Switch Series", name: "2 Switch + 2 Fan + 2 Curtain - 6/8M", modelNo: "PN-LXR-6/8M (2+2+2+0)", price: 5876 },
  { id: "zn-55", srNo: 55, category: "LXR Touch Switch Series", name: "8 Switch + Socket - 6/8M", modelNo: "PN-LXR-6/8M (8+0+0+1U) | PN-LXR-6/8M (8+0+0+1UL)", price: 5614 },
  { id: "zn-56", srNo: 56, category: "LXR Touch Switch Series", name: "6 Switch + 1 Curtain + Socket - 6/8M", modelNo: "PN-LXR-6/8M (6+0+1+1U) | PN-LXR-6/8M (6+0+1+1UL)", price: 5614 },
  { id: "zn-57", srNo: 57, category: "LXR Touch Switch Series", name: "4 Switch + 2 Curtain + Socket - 6/8M", modelNo: "PN-LXR-6/8M (4+0+2+1U) | PN-LXR-6/8M (4+0+2+1UL)", price: 5614 },
  { id: "zn-58", srNo: 58, category: "LXR Touch Switch Series", name: "6 Switch + 1 Fan + Socket - 6/8M", modelNo: "PN-LXR-6/8M (6+1+0+1U) | PN-LXR-6/8M (6+1+0+1UL)", price: 5778 },
  { id: "zn-59", srNo: 59, category: "LXR Touch Switch Series", name: "4 Switch + 1 Fan + 1 Curtain + Socket - 6/8M", modelNo: "PN-LXR-6/8M (4+1+1+1U) | PN-LXR-6/8M (4+1+1+1UL)", price: 5778 },
  { id: "zn-60", srNo: 60, category: "LXR Touch Switch Series", name: "2 Switch + 1 Fan + 2 Curtain + Socket - 6/8M", modelNo: "PN-LXR-6/8M (2+1+2+1U) | PN-LXR-6/8M (2+1+2+1UL)", price: 5778 },
  { id: "zn-61", srNo: 61, category: "LXR Touch Switch Series", name: "4 Switch + 2 Fan + Socket - 6/8M", modelNo: "PN-LXR-6/8M (4+2+0+1U) | PN-LXR-6/8M (4+2+0+1UL)", price: 6006 },
  { id: "zn-62", srNo: 62, category: "LXR Touch Switch Series", name: "2 Switch + 2 Fan + 1 Curtain + Socket - 6/8M", modelNo: "PN-LXR-6/8M (2+2+1+1U) | PN-LXR-6/8M (2+2+1+1UL)", price: 6006 },
  { id: "zn-63", srNo: 63, category: "LXR Touch Switch Series", name: "2 Fan + 2 Curtain + Socket - 6/8M", modelNo: "PN-LXR-6/8M (0+2+2+1U) | PN-LXR-6/8M (0+2+2+1UL)", price: 6006 },
  { id: "zn-64", srNo: 64, category: "LXR Touch Switch Series", name: "4 Switch + 2 Socket - 6/8M", modelNo: "PN-LXR-6/8M (4+0+0+2U)", price: 5484 },
  { id: "zn-65", srNo: 65, category: "LXR Touch Switch Series", name: "2 Switch + 1 Curtain + 2 Socket - 6/8M", modelNo: "PN-LXR-6/8M (2+0+1+2U)", price: 5484 },
  { id: "zn-66", srNo: 66, category: "LXR Touch Switch Series", name: "2 Curtain + 2 Socket - 6/8M", modelNo: "PN-LXR-6/8M (0+0+2+2U)", price: 5484 },
  { id: "zn-67", srNo: 67, category: "LXR Touch Switch Series", name: "2 Switch + 1 Fan + 2 Socket - 6/8M", modelNo: "PN-LXR-6/8M (2+1+0+2U)", price: 5645 },
  { id: "zn-68", srNo: 68, category: "LXR Touch Switch Series", name: "1 Fan + 1 Curtain + 2 Socket - 6/8M", modelNo: "PN-LXR-6/8M (0+1+1+2U)", price: 5645 },
  { id: "zn-69", srNo: 69, category: "LXR Touch Switch Series", name: "10 Switch + 3 Socket - 12M", modelNo: "PN-LXR-12M (10+0+0+3)", price: 10066 },
  { id: "zn-70", srNo: 70, category: "LXR Touch Switch Series", name: "8 Switch + 1 Curtain + 3 Socket - 12M", modelNo: "PN-LXR-12M (8+0+1+3)", price: 10066 },
  { id: "zn-71", srNo: 71, category: "LXR Touch Switch Series", name: "6 Switch + 2 Curtain + 3 Socket - 12M", modelNo: "PN-LXR-12M (6+0+2+3)", price: 10066 },
  { id: "zn-72", srNo: 72, category: "LXR Touch Switch Series", name: "8 Switch + 1 Fan + 3 Socket - 12M", modelNo: "PN-LXR-12M (8+1+0+3)", price: 10066 },
  { id: "zn-73", srNo: 73, category: "LXR Touch Switch Series", name: "6 Switch + 1 Fan + 1 Curtain + 3 Socket - 12M", modelNo: "PN-LXR-12M (6+1+1+3)", price: 10066 },
  { id: "zn-74", srNo: 74, category: "LXR Touch Switch Series", name: "4 Switch + 1 Fan + 2 Curtain + 3 Socket - 12M", modelNo: "PN-LXR-12M (4+1+2+3)", price: 10066 },
  { id: "zn-75", srNo: 75, category: "LXR Touch Switch Series", name: "6 Switch + 2 Fan + 3 Socket - 12M", modelNo: "PN-LXR-12M (6+2+0+3)", price: 10066 },
  { id: "zn-76", srNo: 76, category: "LXR Touch Switch Series", name: "4 Switch + 2 Fan + 1 Curtain + 3 Socket - 12M", modelNo: "PN-LXR-12M (4+2+1+3)", price: 10066 },
  { id: "zn-77", srNo: 77, category: "LXR Touch Switch Series", name: "2 Switch + 2 Fan + 2 Curtain + 3 Socket - 12M", modelNo: "PN-LXR-12M (2+2+2+3)", price: 10066 },

  // Zigbee + WiFi Retrofit In Wall Switch Modules & Relay
  { id: "zn-78", srNo: 78, category: "Zigbee + WiFi Retrofit Modules & Relay", name: "1 Node Retrofit (40A / 3000W)", modelNo: "PN-RFT-1N", price: 1589 },
  { id: "zn-79", srNo: 79, category: "Zigbee + WiFi Retrofit Modules & Relay", name: "2 Node Retrofit (16A / 500W)", modelNo: "PN-RFT-2N", price: 1589 },
  { id: "zn-80", srNo: 80, category: "Zigbee + WiFi Retrofit Modules & Relay", name: "3 Node Retrofit (16A / 300W)", modelNo: "PN-RFT-3N", price: 1589 },
  { id: "zn-81", srNo: 81, category: "Zigbee + WiFi Retrofit Modules & Relay", name: "4 Node Retrofit (16A / 300W)", modelNo: "PN-RFT-4N", price: 1589 },
  { id: "zn-82", srNo: 82, category: "Zigbee + WiFi Retrofit Modules & Relay", name: "1 Curtain + 2 Node Retrofit (3A + 300W)", modelNo: "PN-RFT-2N+1CRT", price: 1589 },
  { id: "zn-83", srNo: 83, category: "Zigbee + WiFi Retrofit Modules & Relay", name: "2 Curtain Retrofit (3A)", modelNo: "PN-RFT-2CRT", price: 1589 },
  { id: "zn-84", srNo: 84, category: "Zigbee + WiFi Retrofit Modules & Relay", name: "25A External Relay", modelNo: "PN-REL-25A", price: 644 },

  // Gateways
  { id: "zn-85", srNo: 85, category: "Gateways", name: "WiFi-Dual Band Wireless Gateway (ZigBee + Sigmesh + Ble + Ble LR / 100 Devices)", modelNo: "PN-GAT-Lite", price: 2457 },
  { id: "zn-86", srNo: 86, category: "Gateways", name: "Pro Gateway Wired (ZigBee + Thread / 100 Devices / Apple HomeKit & Matter)", modelNo: "PN-GAT-Pro", price: 6814 },
  { id: "zn-87", srNo: 87, category: "Gateways", name: "Pro Max All in One Gateway (WiFi-Dual Band+ LAN + 4G / ZigBee + BLE + Thread / Apple HomeKit & Matter) Multi-Protocol • App Control • POE • 200+ Devices • 200m range • 4G Assistant Device +₹3680", modelNo: "PN-GAT-ProMax", price: 10111 },
  { id: "zn-88", srNo: 88, category: "Gateways", name: "ZigBee Signal Repeater (20m Range Boost)", modelNo: "PN-GAT-RPT", price: 1323 },

  // Screens
  { id: "zn-89", srNo: 89, category: "Screens", name: '3.5" Touch Panel (Sigmesh Gateway + IR + VDP + 3 Switch) - On Order', modelNo: "PN-CPS-3.5INCH", price: 10321 },
  { id: "zn-92", srNo: 92, category: "Screens", name: '7" Touch Panel (ZigBee + 360 Degree IR + Sigmesh Gateway + Alexa + VDP + Horizontal & Vertical Both Support) / Desktop Stand Optional +₹5249 - On Order', modelNo: "PN-CPS-7INCH", price: 32700 },
  { id: "zn-93", srNo: 93, category: "Screens", name: '8" Touch Panel (ZigBee + IR + Sigmesh Gateway + Alexa + VDP) - On Order', modelNo: "PN-CPS-8INCH", price: 41874 },
  { id: "zn-94", srNo: 94, category: "Screens", name: '10" Touch Panel (ZigBee + Sigmesh Gateway+ 2 Switch + Alexa + VDP) - On Order', modelNo: "PN-CPS-10INCH", price: 48891 },

  // Sensors, Wireless Switches & Knob
  { id: "zn-95", srNo: 95, category: "Sensors, Wireless Switches & Knob", name: "ZigBee Battery Based Wireless IR Remote", modelNo: "PN-ZWUIR-01", price: 1403 },
  { id: "zn-96", srNo: 96, category: "Sensors, Wireless Switches & Knob", name: "WiFi Mini IR Remote (40mm)", modelNo: "PN-UIR-02", price: 864 },
  { id: "zn-99", srNo: 99, category: "Sensors, Wireless Switches & Knob", name: "4 Button Wireless Switch With magnetic wall mount (ZigBee / 12 Scene / Inbuilt Rechargeable / Zigbee Light control)", modelNo: "PN-WMS-12SW", price: 3223 },
  { id: "zn-100", srNo: 100, category: "Sensors, Wireless Switches & Knob", name: "6 Button Wireless Metal Finish Switch With magnetic wall mount (ZigBee / 18 Scene / battery)", modelNo: "PN-WMS-18SW", price: 6664 },
  { id: "zn-101", srNo: 101, category: "Sensors, Wireless Switches & Knob", name: "Wireless Rotary Knob (ZigBee / Dim + CCT + RGB + Scene)", modelNo: "PN-KNB-01", price: 1690 },
  { id: "zn-102", srNo: 102, category: "Sensors, Wireless Switches & Knob", name: "Premium Wireless Rotary Knob (ZigBee / Curtain + Lighting Control) Dim + CCT + Scene Control • Metal Finish Shine Gold / Gun Black", modelNo: "PN-KNB-03", price: 5687 },

  // Digital Door Locks — Essential Series
  { id: "zn-104", srNo: 104, category: "Digital Door Locks — Essential Series", name: "Series 1 Pro Lock Fingerprint + RFID + PIN + Key / App (WiFi +₹550 /ZigBee(Lock Bind) +₹850 /RX-TX +₹1100)", modelNo: "PN-DL-S1Pro", price: 2765 },
  { id: "zn-105", srNo: 105, category: "Digital Door Locks — Essential Series", name: "Series 1 Pro-G Lock Fingerprint + RFID + PIN + Key / App (WiFi +₹550 /ZigBee(Lock Bind) +₹850 /RX-TX +₹1100)", modelNo: "PN-DL-S1Pro-G", price: 3419 },
  { id: "zn-106", srNo: 106, category: "Digital Door Locks — Essential Series", name: "Series 2 Lock (Fingerprint + RFID + PIN + Key / App (WiFi +₹550 /ZigBee(Lock Bind) +₹850 /RX-TX +₹1100)", modelNo: "PN-WDL-S2", price: 4119 },
  { id: "zn-107", srNo: 107, category: "Digital Door Locks — Essential Series", name: "Series 2 Pro Lock (Face ID + Palm + RFID + PIN + Key + Camera + Screen + App + Doorbell 2 Way Talk + Active Anytime Unlock + Lock Bind + Fingerprint / 3rd Party RX-TX Remote +₹1100)", modelNo: "PN-WDL-S2 Pro", price: 6534 },
  { id: "zn-108", srNo: 108, category: "Digital Door Locks — Essential Series", name: "Series 3 Pro Lock (CNC Finish + Face ID + Palm + RFID + PIN + Key + Camera + Screen + App + Doorbell 2 Way Talk + Active Anytime Unlock + Lock Bind + Fingerprint / 3rd Party RX-TX Remote + ₹1100)", modelNo: "PN-WDL-S3Pro", price: 7840 },
  { id: "zn-111", srNo: 111, category: "Digital Door Locks — Essential Series", name: "R1 Rim Lock (RFID + PIN + Fingerprint + Key) / App (WiFi +₹550 / TUYA + RX-TX + ₹1100)", modelNo: "PN-DL-R1", price: 4732 },
  { id: "zn-112", srNo: 112, category: "Digital Door Locks — Essential Series", name: "R1 D : Dual Fingerprint Rim Lock (RFID + PIN + FP + Key) / App (WiFi +₹550 / TUYA + RX-TX +₹1100)", modelNo: "PN-DL-R1D", price: 6090 },
  { id: "zn-113", srNo: 113, category: "Digital Door Locks — Essential Series", name: "AL1 Aluminum Profile Lock (Fingerprint + RFID + PIN + Key + APP - Ble)", modelNo: "PN-ADL-AL1", price: 4665 },
  { id: "zn-114", srNo: 114, category: "Digital Door Locks — Essential Series", name: "B1 Internal Lock (Fingerprint + RFID + PIN + Key + APP - Ble)", modelNo: "PN-BDL-B1", price: 5663 },
  { id: "zn-115", srNo: 115, category: "Digital Door Locks — Essential Series", name: "H1 Internal Lock (Fingerprint + RFID + PIN + Key + APP - Ble)", modelNo: "PN-HDL-H1", price: 2401 },
  { id: "zn-116", srNo: 116, category: "Digital Door Locks — Essential Series", name: "G0 Glass Lock (Fingerprint + PIN + App - Ble / Wireless Remote +₹450)", modelNo: "PN-BDL-G0", price: 3748 },

  // Digital Door Locks — Imperial Series
  { id: "zn-117", srNo: 117, category: "Digital Door Locks — Imperial Series", name: "Series 4 Lock (Black Matte Finish + Face ID + Palm + RFID + PIN + Key + Camera + Screen + App + Doorbell 2 Way Talk + Active Anytime Unlock + Lock Bind + Fingerprint / 3rd Party RX-TX Remote +₹1100)", modelNo: "PN-WDL-S4", price: 13797 },
  { id: "zn-118", srNo: 118, category: "Digital Door Locks — Imperial Series", name: "Series 4 Pro AI Lock (Black Matte Finish + AI Voice Enabled Front Touch Screen + Inbuilt PIN In Screen + Face ID + Palm + RFID + Key + Camera + Screen + App + Doorbell 2 Way Talk + Active Anytime Unlock + Lock Bind + Fingerprint)", modelNo: "PN-WDL-S4 pro Ai", price: 15921 },
  { id: "zn-119", srNo: 119, category: "Digital Door Locks — Imperial Series", name: "Series 5 AI Lock (Blue/Gold/Black/Grey/Red Colors + Face ID + Palm + RFID + PIN + Key + Camera + Screen + App + Doorbell 2 Way Talk + Active Anytime Unlock + Lock Bind + Fingerprint)", modelNo: "PN-WDL-S5 Ai", price: 11956 },
  { id: "zn-120", srNo: 120, category: "Digital Door Locks — Imperial Series", name: "Series 6 Pro AI Lock (Solid Silver Finish + Face ID + Palm + RFID + PIN + Key + Camera + Screen + App + Doorbell 2 Way Talk + Active Anytime Unlock + Lock Bind + Fingerprint / 3rd Party RX-TX Remote +₹1100)", modelNo: "PN-WDL-S6 Pro Ai", price: 27069 },
  { id: "zn-121", srNo: 121, category: "Digital Door Locks — Imperial Series", name: "Series 7 Villa DoorLock 3 Feet Long Handle Black Matte + CNC Back + Face ID + Palm + RFID + PIN + Key + Camera + Screen + App + Doorbell 2 Way Talk + Active Anytime Unlock + Lock Bind + Fingerprint / 3rd Party RX-TX Remote +₹1100 + Big 9 latch Mortise", modelNo: "PN-WDL-S7", price: 19607 },
  { id: "zn-122", srNo: 122, category: "Digital Door Locks — Imperial Series", name: "G1 Glass Lock (App + Fingerprint + PIN + Key + Wireless Remote) / Extra Remote +₹450", modelNo: "PN-GDL-G1", price: 7402 },

  // Cabinet & Wardrobe Locks
  { id: "zn-123", srNo: 123, category: "Cabinet & Wardrobe Locks", name: "WD1 Cabinet Lock (Fingerprint / Pull Ring / Type-C Backup)", modelNo: "PN-WD1", price: 822 },
  { id: "zn-124", srNo: 124, category: "Cabinet & Wardrobe Locks", name: "WD2 Hidden Cabinet Lock (RFID + NFC)", modelNo: "PN-WD2", price: 626 },

  // Camera & Video Door Phone
  { id: "zn-125", srNo: 125, category: "Camera & Video Door Phone", name: "WiFi Video Doorbell (Battery + Wired / 1080p / App + Alexa) Motion Sensor • RF Chime • Smart Lock Bind • 2M Indian Standard Fit • Extra Indoor Chime +₹740", modelNo: "PN-DB-DC02", price: 3783 },
  { id: "zn-126", srNo: 126, category: "Camera & Video Door Phone", name: '7" Touch Screen VDP System (Full HD / App / 2 Door Unlock) Supports 4 Indoor + 2 Outdoor Units + Wireless ONVIF camera + wired camera • Extra Indoor Screen+Adapter +₹5200 / Outdoor +₹2400', modelNo: "PN-VDP-TY", price: 10048 },
  { id: "zn-127", srNo: 127, category: "Camera & Video Door Phone", name: 'Basic 4 Wire Analog VDP Kit (7" Monitor + Camera) Intercom • Monitor • Unlock • On Order Only • 1 Year Of Warranty*', modelNo: "PN-VDP-BC", price: 3320, priceNote: "200+ qty" },

  // Hotel Automation
  { id: "zn-128", srNo: 128, category: "Hotel Automation", name: "High Security Smart Hotel Door Lock With RFID, Physical Key, Mobile App, Managed By PC Hotel Software (Lead Time 45 to 60 days after advance order)", modelNo: "PN-HL-CAT", price: null, priceNote: "Contact for Dealer Price" },

  // Smart Motorized Curtain Solutions
  { id: "zn-129", srNo: 129, category: "Smart Motorized Curtain Solutions", name: "AC Tubular Motor 35mm | 6Nm | 28rpm | 220V", modelNo: "PN-TUBM-35mm", price: 4014 },
  { id: "zn-130", srNo: 130, category: "Smart Motorized Curtain Solutions", name: "1.2Nm Curtain Motor (ZigBee / Up to 50KG / 2 Wire) Soft Touch Start • Auto Operation", modelNo: "PN-CURM-1.2Z", price: 2488 },
  { id: "zn-131", srNo: 131, category: "Smart Motorized Curtain Solutions", name: "2Nm Curtain Motor (ZigBee / Up to 90KG / 2 Wire) Soft Touch Start • Auto Operation", modelNo: "PN-CURM-2Z", price: 2660 },
  { id: "zn-132", srNo: 132, category: "Smart Motorized Curtain Solutions", name: "10ft Curtain Track Set (Center Opening / Expandable) Includes Drivers & Accessories", modelNo: "PN-ECMT-10F", price: 5369 },
  { id: "zn-133", srNo: 133, category: "Smart Motorized Curtain Solutions", name: "15ft Curtain Track Set (Center Opening / Expandable) Includes Drivers & Accessories", modelNo: "PN-ECMT-15F", price: 6688 },
  { id: "zn-134", srNo: 134, category: "Smart Motorized Curtain Solutions", name: "Custom Curtain Track (Per Feet / Center & Single Opening) Includes Drivers & Accessories", modelNo: "PN-CMT-1F01", price: 539 },
  { id: "zn-135", srNo: 135, category: "Smart Motorized Curtain Solutions", name: "Curtain Remote (2 Channel)", modelNo: "PN-CMR-2CH", price: 448 },

  // Lighting — COB, Panel LED Drivers
  { id: "zn-136", srNo: 136, category: "Lighting — COB & Panel LED Drivers", name: "8–12W LPF Driver (ZigBee / 1% Dim + CCT) (DC:280mA / 24-38V)", modelNo: "PN-ZLD-812", price: 815 },
  { id: "zn-137", srNo: 137, category: "Lighting — COB & Panel LED Drivers", name: "12–18W LPF Driver (ZigBee / 1% Dim + CCT) (DC:280mA / 36-60V)", modelNo: "PN-ZLD-1218", price: 948 },
  { id: "zn-138", srNo: 138, category: "Lighting — COB & Panel LED Drivers", name: "7–15W HPF Driver (ZigBee / 0.1% Dim + CCT) 170–350mA • 30–40V • 4KV Surge 130×30×20 mm Slim (DALI-like)", modelNo: "PN-ZLD-715", price: 850 },
  { id: "zn-139", srNo: 139, category: "Lighting — COB & Panel LED Drivers", name: "16–24W HPF Driver (ZigBee / 0.1% Dim + CCT) 400–600mA • 30–40V • 4KV Surge 121×45×25 mm (DALI-like)", modelNo: "PN-ZLD-1624", price: 899 },

  // Smart LED Strip Light Modules
  { id: "zn-140", srNo: 140, category: "Smart LED Strip Light Modules", name: "CCT LED Strip (2700K–6500K / 240 LED/m / 24V / 10mm) Tunable White • Profile & Stretch Ceiling • Price Per Meter", modelNo: "PN-CCT240-24V", price: 160 },
  { id: "zn-141", srNo: 141, category: "Smart LED Strip Light Modules", name: "RGB+CCT LED Strip (24V / 5050 / 12mm) Ambient & Cove Lighting • Price Per Meter", modelNo: "PN-RGBCW60-24V", price: 350 },
  { id: "zn-142", srNo: 142, category: "Smart LED Strip Light Modules", name: "Pixel RGBCW LED Module (24V / DMX512 / 3030) Dynamic Color • Stretch Ceiling Lighting • Addressable • High Intensity", modelNo: "PN-RGBCWIC-3030", price: 143 },
  { id: "zn-143", srNo: 143, category: "Smart LED Strip Light Modules", name: "Ultra CCT LED Strip (2000K–10000K / 144 LED/m / 2835 / 24V / 5mm) Sky Light • Human Centric Lighting • Warm Amber to Deep Blue Spectrum", modelNo: "PN-CCT144-24V", price: 483 },

  // LED Controllers
  { id: "zn-144", srNo: 144, category: "LED Controllers", name: "LED Strip Controller 15A (ZigBee / Dim + CCT / 5V–24V)", modelNo: "PN-ZSD-2CH16A", price: 945 },
  { id: "zn-145", srNo: 145, category: "LED Controllers", name: "LED Strip Controller 15A (ZigBee / RGB + CCT / 5V–24V)", modelNo: "PN-ZSD-5CH16A", price: 945 },
  { id: "zn-146", srNo: 146, category: "LED Controllers", name: "5-in-1 SPI Strip Controller (RGB+CCT / Music / 5V–24V) Dream Color • 1024 Pixel • MIC Built-in", modelNo: "PN-SPI-5CH1024pix", price: 1435 },
  { id: "zn-147", srNo: 147, category: "LED Controllers", name: "CC Tunable White LED Controller (ZigBee / Dim + CCT / 5V–24V) Sky Light & Human Centric Lighting (2 Wire CCT Tune, No Voltage Drop For long Strips)", modelNo: "PN-CW-PWM", price: 3160 },

  // Power Supply
  { id: "zn-148", srNo: 148, category: "Power Supply", name: "12V Power Supply 5A / 10A +₹120 / 16A +₹350", modelNo: "12VPS", price: 476 },
  { id: "zn-149", srNo: 149, category: "Power Supply", name: "24V Power Supply 4.15A / 8.5A +₹190 / 12.5A +₹280", modelNo: "24VPS", price: 591 },

  // Zigbee Smart Down Lights & Panel Lights
  { id: "zn-150", srNo: 150, category: "Zigbee Smart Down Lights & Panel Lights", name: "Deep Square 12W Ø100mm", modelNo: "PN-PL-A01", price: 1330 },
  { id: "zn-151", srNo: 151, category: "Zigbee Smart Down Lights & Panel Lights", name: "Deep Square 18W Ø135mm", modelNo: "PN-PL-A02", price: 1624 },
  { id: "zn-152", srNo: 152, category: "Zigbee Smart Down Lights & Panel Lights", name: "Deep Round 12W Ø100mm", modelNo: "PN-PL-A03", price: 1330 },
  { id: "zn-153", srNo: 153, category: "Zigbee Smart Down Lights & Panel Lights", name: "Deep Round 18W Ø145mm", modelNo: "PN-PL-A04", price: 1624 },
  { id: "zn-154", srNo: 154, category: "Zigbee Smart Down Lights & Panel Lights", name: "Glowria 12W Ø93mm", modelNo: "PN-PL-B05", price: 1613 },
  { id: "zn-155", srNo: 155, category: "Zigbee Smart Down Lights & Panel Lights", name: "Glowria 18W Ø155mm", modelNo: "PN-PL-B06", price: 2002 },

  // Surface Downlights
  { id: "zn-156", srNo: 156, category: "Surface Downlights", name: "Glow Fall 16W", modelNo: "PN-PL-B09", price: 1592 },
  { id: "zn-157", srNo: 157, category: "Surface Downlights", name: "Luma Drop 12W", modelNo: "PN-PL-B10", price: 1529 },
  { id: "zn-158", srNo: 158, category: "Surface Downlights", name: "Luma Drop 18W", modelNo: "PN-PL-B11", price: 1855 },

  // Zigbee Smart Spot Lights — Surface
  { id: "zn-159", srNo: 159, category: "Zigbee Smart Spot Lights — Surface", name: "SURFACE CYLINDER 12W H125mm", modelNo: "PN-COB-B01", price: 2065 },
  { id: "zn-160", srNo: 160, category: "Zigbee Smart Spot Lights — Surface", name: "SURFACE CYLINDER 18W H125mm", modelNo: "PN-COB-B02", price: 2191 },
  { id: "zn-161", srNo: 161, category: "Zigbee Smart Spot Lights — Surface", name: "SURFACE ANGLE MOVABLE CYLINDER 12W H95mm", modelNo: "PN-COB-B03", price: 2005 },

  // Concealed Anti-Glare Spot Lights
  { id: "zn-162", srNo: 162, category: "Concealed Anti-Glare Spot Lights", name: "Vision Safe 12W Ø65mm", modelNo: "PN-COB-D07", price: 1771 },
  { id: "zn-163", srNo: 163, category: "Concealed Anti-Glare Spot Lights", name: "Nimbus 12W Ø75mm", modelNo: "PN-COB-E50", price: 1781 },
  { id: "zn-164", srNo: 164, category: "Concealed Anti-Glare Spot Lights", name: "Glare Guard 12W Ø75mm", modelNo: "PN-COB-D51", price: 2033 },
  { id: "zn-165", srNo: 165, category: "Concealed Anti-Glare Spot Lights", name: "Glare Guard 24W (2 × 12W) Ø160×75mm", modelNo: "PN-COB-D52", price: 3542 },
  { id: "zn-166", srNo: 166, category: "Concealed Anti-Glare Spot Lights", name: "Prism 12W Ø78mm", modelNo: "PN-COB-B53", price: 1529 },
  { id: "zn-167", srNo: 167, category: "Concealed Anti-Glare Spot Lights", name: "Prism 18W Ø90mm", modelNo: "PN-COB-B54", price: 1760 },
  { id: "zn-168", srNo: 168, category: "Concealed Anti-Glare Spot Lights", name: "ORA 12W Ø75mm", modelNo: "PN-COB-B55", price: 1876 },
  { id: "zn-169", srNo: 169, category: "Concealed Anti-Glare Spot Lights", name: "ORA 18W Ø95mm", modelNo: "PN-COB-B56", price: 2096 },
  { id: "zn-170", srNo: 170, category: "Concealed Anti-Glare Spot Lights", name: "Glow Lust 12W Ø75mm", modelNo: "PN-COB-B57", price: 1865 },
  { id: "zn-171", srNo: 171, category: "Concealed Anti-Glare Spot Lights", name: "Glow Lust 18W Ø115mm", modelNo: "PN-COB-B58", price: 2373 },
  { id: "zn-172", srNo: 172, category: "Concealed Anti-Glare Spot Lights", name: "Deepcone pro 7W Ø35mm", modelNo: "PN-COB-B59", price: 1529 },
  { id: "zn-173", srNo: 173, category: "Concealed Anti-Glare Spot Lights", name: "Deepcone pro 12W Ø55mm", modelNo: "PN-COB-B60", price: 1760 },
  { id: "zn-174", srNo: 174, category: "Concealed Anti-Glare Spot Lights", name: "Deepcone pro 18W Ø68mm", modelNo: "PN-COB-B61", price: 2159 },
  { id: "zn-175", srNo: 175, category: "Concealed Anti-Glare Spot Lights", name: "Softspill 7W Ø58mm", modelNo: "PN-COB-D62", price: 1382 },
  { id: "zn-176", srNo: 176, category: "Concealed Anti-Glare Spot Lights", name: "Softspill 12W Ø75mm", modelNo: "PN-COB-D63", price: 1487 },

  // Concealed Spot Lights
  { id: "zn-177", srNo: 177, category: "Concealed Spot Lights", name: "ULTRA LOW 12W Ø65mm", modelNo: "PN-COB-A63", price: 1277 },
  { id: "zn-178", srNo: 178, category: "Concealed Spot Lights", name: "Glanza Curve 7W Ø65mm", modelNo: "PN-COB-A64", price: 1214 },
  { id: "zn-179", srNo: 179, category: "Concealed Spot Lights", name: "Glanza Curve 12W Ø75mm", modelNo: "PN-COB-A65", price: 1288 },
  { id: "zn-180", srNo: 180, category: "Concealed Spot Lights", name: "Glanza Curve 18W Ø85mm", modelNo: "PN-COB-A66", price: 1571 },
  { id: "zn-181", srNo: 181, category: "Concealed Spot Lights", name: "Low Dapper 12W Ø66mm", modelNo: "PN-COB-A67", price: 1277 },
  { id: "zn-182", srNo: 182, category: "Concealed Spot Lights", name: "Jett Spot 7W Ø68mm", modelNo: "PN-COB-A68", price: 1288 },
  { id: "zn-183", srNo: 183, category: "Concealed Spot Lights", name: "Jett Spot 12W Ø95mm", modelNo: "PN-COB-A69", price: 1382 },
  { id: "zn-184", srNo: 184, category: "Concealed Spot Lights", name: "Deep Cone 7W Ø35mm", modelNo: "PN-COB-A70", price: 1225 },
  { id: "zn-185", srNo: 185, category: "Concealed Spot Lights", name: "Deep Cone 12W Ø55mm", modelNo: "PN-COB-A71", price: 1393 },
  { id: "zn-186", srNo: 186, category: "Concealed Spot Lights", name: "Sigma Spot 12W Ø75mm", modelNo: "PN-COB-A72", price: 1403 },
  { id: "zn-187", srNo: 187, category: "Concealed Spot Lights", name: "Flex Beam 12W Ø90mm", modelNo: "PN-COB-A73", price: 1687 },
  { id: "zn-188", srNo: 188, category: "Concealed Spot Lights", name: "Insta Glow 7W Ø35mm", modelNo: "PN-COB-B74", price: 1928 },
  { id: "zn-189", srNo: 189, category: "Concealed Spot Lights", name: "Insta Glow 12W Ø55mm", modelNo: "PN-COB-B75", price: 2033 },
  { id: "zn-190", srNo: 190, category: "Concealed Spot Lights", name: "Insta Glow 18W Ø75mm", modelNo: "PN-COB-B76", price: 2583 },
  { id: "zn-191", srNo: 191, category: "Concealed Spot Lights", name: "Sharp Beam 7W Ø45mm", modelNo: "PN-COB-B77", price: 1865 },
  { id: "zn-192", srNo: 192, category: "Concealed Spot Lights", name: "Sharp Beam 12W Ø55mm", modelNo: "PN-COB-B78", price: 2075 },
  { id: "zn-193", srNo: 193, category: "Concealed Spot Lights", name: "Sharp Beam 18W Ø75mm", modelNo: "PN-COB-B79", price: 2383 },
  { id: "zn-194", srNo: 194, category: "Concealed Spot Lights", name: "Prism Pro 12W - Honeycomb Filter Ø75mm", modelNo: "PN-COB-D80", price: 1634 },
  { id: "zn-195", srNo: 195, category: "Concealed Spot Lights", name: "Value COB 7W Ø60mm", modelNo: "PN-COB-A82", price: 1204 },
  { id: "zn-196", srNo: 196, category: "Concealed Spot Lights", name: "Value COB 12W Ø75mm", modelNo: "PN-COB-A83", price: 1267 },
  { id: "zn-197", srNo: 197, category: "Concealed Spot Lights", name: "Value COB 18W Ø85mm", modelNo: "PN-COB-A84", price: 1550 },
  { id: "zn-198", srNo: 198, category: "Concealed Spot Lights", name: "AuraGlow 12W Ø70 mm", modelNo: "PN-COB-B85", price: 1760 },
  { id: "zn-199", srNo: 199, category: "Concealed Spot Lights", name: "AuraGlow 18W Ø85 mm", modelNo: "PN-COB-B86", price: 2159 },
  { id: "zn-200", srNo: 200, category: "Concealed Spot Lights", name: "AURA Pullout 12W Ø75mm", modelNo: "PN-COB-B87", price: 2306 },
  { id: "zn-201", srNo: 201, category: "Concealed Spot Lights", name: "AURA Pullout 2 × 12W", modelNo: "PN-COB-B88", price: 3647 },

  // Laser Linear Spot Lights
  { id: "zn-202", srNo: 202, category: "Laser Linear Spot Lights", name: "Linea Glow 10W Ø25×119mm", modelNo: "PN-COB-D88", price: 1645 },
  { id: "zn-203", srNo: 203, category: "Laser Linear Spot Lights", name: "Luma Line 15W Ø45×146mm", modelNo: "PN-COB-D89", price: 2383 },
  { id: "zn-204", srNo: 204, category: "Laser Linear Spot Lights", name: "Glimmer 10W Ø24×120mm", modelNo: "PN-COB-D90", price: 2436 },
  { id: "zn-205", srNo: 205, category: "Laser Linear Spot Lights", name: "Seam Line Trimless 10W", modelNo: "PN-COB-D91", price: 2856 },
  { id: "zn-206", srNo: 206, category: "Laser Linear Spot Lights", name: "Mini Laser Blade 10W Ø102×26mm", modelNo: "PN-COB-A92", price: 1613 },
  { id: "zn-207", srNo: 207, category: "Laser Linear Spot Lights", name: "Mini Laser Blade 15W Ø65×65mm", modelNo: "PN-COB-A93", price: 2012 },

  // Extra Accessories
  { id: "zn-208", srNo: 208, category: "Extra Accessories", name: "Aluminium Metal High Quality 360 Degree Rotating Doorlock Stand for Demo", modelNo: "", price: 2154 },
  { id: "zn-209", srNo: 209, category: "Extra Accessories", name: "High Quality PC 360 Degree Rotating Doorlock Stand for Demo", modelNo: "", price: 1410 },
  { id: "zn-210", srNo: 210, category: "Extra Accessories", name: "Economy PC 360 Degree Rotating Doorlock Stand for Demo", modelNo: "", price: 923 },
  { id: "zn-211", srNo: 211, category: "Extra Accessories", name: "Lithium ion Battery Replacement For Rechargeable Doorlocks • 6 month Of Warranty*", modelNo: "", price: 1199 },
  { id: "zn-212", srNo: 212, category: "Extra Accessories", name: "Smart IC Based RFID Card Replacement For Smart Doorlocks", modelNo: "", price: 49 },
  { id: "zn-213", srNo: 213, category: "Extra Accessories", name: "Smart Lock Full Stainless Mortise Door Lock Body 6068 Size SS304", modelNo: "", price: 499 },
  { id: "zn-214", srNo: 214, category: "Extra Accessories", name: "Lock Cylinder With 2 Computerized keys For Smart lock", modelNo: "", price: 560 },
  { id: "zn-215-a", srNo: 215, category: "Extra Accessories", name: "Touch panel Extra Glass (2M / 4M)", modelNo: "", price: 600 },
  { id: "zn-215-b", srNo: 215, category: "Extra Accessories", name: "Touch panel Extra Glass (6/8M)", modelNo: "", price: 650 },
  { id: "zn-216-a", srNo: 216, category: "Extra Accessories", name: "Touch panel Extra Bezel (2M)", modelNo: "", price: 800 },
  { id: "zn-216-b", srNo: 216, category: "Extra Accessories", name: "Touch panel Extra Bezel (4M)", modelNo: "", price: 900 },
  { id: "zn-216-c", srNo: 216, category: "Extra Accessories", name: "Touch panel Extra Bezel (6/8M)", modelNo: "", price: 1100 },
  { id: "zn-217", srNo: 217, category: "Extra Accessories", name: "5 Pin Socket + USB Type A & C 18W Fast charging Replacement Cost • 2 Years Of Warranty*", modelNo: "", price: 499 },
];

export const ZENITH_CATEGORIES: string[] = Array.from(
  new Set(ZENITH_PRODUCTS.map((p) => p.category))
);

export function formatZenithProductDescription(product: ZenithProduct): string {
  return product.modelNo
    ? `${product.name}\nModel: ${product.modelNo}`
    : product.name;
}
