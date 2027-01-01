export const INITIAL_PRODUCTS = [
  {
    "id": 1,
    "name": "All in One IoT kit (ESP32)",
    "category": "IoT Kits",
    "price": "₹3,499",
    "mrp": "₹4,999",
    "badge": "Best Seller",
    "stock": 20,
    "image": "/products/all-in-one-iot-kit-esp32.jpg",
    "images": [
      "/products/all-in-one-iot-kit-esp32.jpg"
    ],
    "description": "The All in One IoT kit (ESP32) is a comprehensive prototyping and educational ecosystem powered by a dual-core Xtensa LX6 controller. Built for next-generation telecommunications, remote monitoring, and IoT research, this kit natively integrates long-range LoRa wireless telemetry, a SIMCom A7672S high-speed 4G LTE cellular modem, Free Space Optics (FSO) laser communication, onboard environmental sensors (barometric pressure, temperature, humidity), 0.96\" I2C OLED display, microSD data logging, LM386 audio amplification, and opto-isolated relay controls.",
    "specs": "[Main Controller Board]\n• Core: Dual-core Xtensa LX6 at up to 240 MHz, 520 KB SRAM, typically 4 MB flash\n• Wireless: Wi-Fi 802.11 b/g/n (2.4 GHz) and Bluetooth 4.2 (Classic and BLE)\n• I/O Interfaces: About 34 GPIOs, 12-bit ADC, DAC, I2C, SPI, UART, PWM, touch pins\n• Programming & Control: Micro-USB for programming, with EN (reset) and BOOT buttons\n• Logic & Power: 3.3 V logic, with a 5 V input via VIN or USB\n\n[SIMCom A7672S 4G Cellular Module]\n• Cellular Standard: LTE Cat-1, roughly 10 Mbps down and 5 Mbps up, with 2G fallback depending on variant\n• SIM & Antennas: Nano or micro SIM slot, main and auxiliary u.FL antenna connectors\n• Interfaces: UART/AT-command interface to the ESP32, plus a micro-USB port and 3.5 mm audio jack on the breakout\n• Power Design: Onboard regulator and bulk capacitors, since the modem draws current spikes up to about 2 A\n• Regional Variant: Check the full part number on the sticker, because supported LTE bands vary by variant (the India variant is the A7672S-LASE)\n\n[Long-Range Radio LoRa]\n• Module Class: RF-96 class module on an adaptor board with an SMA antenna connector\n• Control & Range: Typically SPI-controlled, with a range of several km line-of-sight\n• Frequency Bands: Check the frequency printed on the module (433, 868 or 915 MHz). India's license-free band is 865–867 MHz\n• Operating Voltage: 3.3Volt operated\n\n[Inbuilt Sensors on the Board]\n• Barometric Pressure: BMP180/BMP280-type module (GY-68) | I2C, 300–1100 hPa, 3.3 V\n• Temp & Humidity: DHT11 (blue module) | 0–50 °C ±2 °C, 20–90 % RH ±5%\n\n[OLED Display & Actuators in Kit]\n• OLED: 0.96\" SSD1306, 128×64, I2C (GND, VDD, SCK, SDA)\n• SD Card Reader: SPI microSD module for data logging\n• Relay: 5 V single-channel with transistor driver, flyback diode and LED. The 3-way screw terminal is COM/NO/NC, and relays of this type are typically rated 10 A at 250 VAC or 30 VDC\n• Audio Amplifier: LM386-based module with a gain trimmer and screw-terminal speaker output, powered at 5-12 V\n• Buttons: 2 push buttons with pull-up/down resistors\n• LEDs: Red and green status LEDs, plus a red indicator in the FSO section\n\n[FSO - Laser & Phototransistor]\n• Laser Output Power: 5mW\n• Laser Wavelength: 650nm laser\n• Laser Working Voltage: 3V – 5V\n• Laser Operating Current: <40mA\n• Laser Shape & Color: Red Dot\n• Laser Working Temp: -10 ~ 40 DegC\n• Laser Housing Material: Copper\n• Laser Dimensions: 6 x 18 mm (diameter x length), Outer diameter: 6mm\n• Phototransistor Mounting: Through Hole\n• Collector-Emitter Breakdown Voltage: 45V\n• Collector-Base Breakdown Voltage: 45V\n• Emitter-Base Breakdown Voltage: 5V\n• On-State Collector Current: 0.5mA\n• Reception Angle: ±10°\n• Operating Temperature Range: -65 to 125 °C"
  },
  {
    "id": 2,
    "name": "All in One IoT Grove kit (Pi5+ESP32)",
    "category": "IoT Kits",
    "price": "₹14,999",
    "mrp": "₹18,999",
    "badge": "Flagship",
    "stock": 12,
    "image": "/products/all-in-one-iot-grove-kit-pi5-esp32.jpg",
    "images": [
      "/products/all-in-one-iot-grove-kit-pi5-esp32.jpg"
    ],
    "description": "The All in One IoT Grove kit (Pi5+ESP32) is an industry-leading hybrid development platform pairing the extreme processing and AI compute power of Raspberry Pi 5 (8GB) with the real-time edge responsiveness of an ESP32 co-processor. Engineered with plug-and-play Grove standardized interfaces, long-range LoRa wireless communication, high-speed SIMCom A7672S 4G LTE cellular connectivity, Free Space Optics (FSO) laser transmitter & phototransistor receiver, onboard BMP180/BMP280 barometric sensing, 0.96\" I2C OLED display, microSD data logging, and LM386 audio amplification for smart edge gateways, automated robotics, and enterprise IoT systems.",
    "specs": "[Main Controller Board (ESP32)]\n• Core: Dual-core Xtensa LX6 at up to 240 MHz, 520 KB SRAM, typically 4 MB flash\n• Wireless: Wi-Fi 802.11 b/g/n (2.4 GHz) and Bluetooth 4.2 (Classic and BLE)\n• I/O Interfaces: About 34 GPIOs, 12-bit ADC, DAC, I2C, SPI, UART, PWM, touch pins\n• Programming & Control: Micro-USB for programming, with EN (reset) and BOOT buttons\n• Logic & Power: 3.3 V logic, with a 5 V input via VIN or USB\n\n[Main Controller Board (RPI5)]\n• SoC / Processor: Broadcom BCM2712, 2.4GHz quad-core 64-bit ARM Cortex-A76 with 512KB caches and a 2MB shared L3 cache\n• System Memory: 8GB LPDDR4X-4267 SDRAM\n• Display Output: Dual 4Kp60 HDMI display output with HDR support\n• Wireless Networking: Dual-band 2.4GHz and 5.0GHz 802.11ac Wi-Fi\n• Bluetooth: Bluetooth 5.0 / Bluetooth Low Energy (BLE)\n• Storage Interface: microSD card slot with high-speed SDR104 mode support\n• USB Ports: 2 x USB 3.0 (simultaneous 5Gb/s operation), 2 x USB 2.0 ports\n• Wired Ethernet: Gigabit Ethernet with PoE+ support (requires PoE+ HAT)\n• Expansion Bus: PCIe 2.0 x1 interface for fast peripherals (M.2 HAT compatible)\n• Power Inlet: 5V/5A DC power via USB-C with Power Delivery (PD) support\n• GPIO Header: Raspberry Pi standard 40-pin header\n• Real-Time Clock: RTC powered from external battery\n• Environmental: No SVHC (04-Feb-2026)\n\n[SIMCom A7672S 4G Cellular Module]\n• Cellular Standard: LTE Cat-1, roughly 10 Mbps down and 5 Mbps up, with 2G fallback depending on variant\n• SIM & Antennas: Nano or micro SIM slot, main and auxiliary u.FL antenna connectors\n• Interfaces: UART/AT-command interface to the ESP32, plus a micro-USB port and 3.5 mm audio jack on the breakout\n• Power Design: Onboard regulator and bulk capacitors, since the modem draws current spikes up to about 2 A\n• Regional Variant: Check the full part number on the sticker, because supported LTE bands vary by variant (the India variant is the A7672S-LASE)\n\n[Long-Range Radio LoRa]\n• Module Class: RF-96 class module on an adaptor board with an SMA antenna connector\n• Control & Range: Typically SPI-controlled, with a range of several km line-of-sight\n• Frequency Bands: Check the frequency printed on the module (433, 868 or 915 MHz). India's license-free band is 865–867 MHz\n• Operating Voltage: 3.3Volt operated\n\n[Inbuilt Sensors on the Board]\n• Barometric Pressure: BMP180/BMP280-type module (GY-68) | I2C, 300–1100 hPa, 3.3 V\n\n[OLED Display & Actuators in Kit]\n• OLED: 0.96\" SSD1306, 128×64, I2C (GND, VDD, SCK, SDA)\n• SD Card Reader: SPI microSD module for data logging\n• Audio Amplifier: LM386-based module with a gain trimmer and screw-terminal speaker output, powered at 5-12 V\n• LEDs: Red and green status LEDs, plus a red indicator in the FSO section\n\n[FSO - Laser & Phototransistor]\n• Laser Output Power: 5mW\n• Laser Wavelength: 650nm laser\n• Laser Working Voltage: 3V – 5V\n• Laser Operating Current: <40mA\n• Laser Shape & Color: Red Dot\n• Laser Working Temp: -10 ~ 40 DegC\n• Laser Housing Material: Copper\n• Laser Dimensions: 6 x 18 mm (diameter x length), Outer diameter: 6mm\n• Phototransistor Mounting: Through Hole\n• Collector-Emitter Breakdown Voltage: 45V\n• Collector-Base Breakdown Voltage: 45V\n• Emitter-Base Breakdown Voltage: 5V\n• On-State Collector Current: 0.5mA\n• Reception Angle: ±10°\n• Operating Temperature Range: -65 to 125 °C"
  },
  {
    "id": 3,
    "name": "All in One IoT Grove kit (Arduino Mega)",
    "category": "IoT Kits",
    "price": "₹5,499",
    "mrp": "₹6,999",
    "badge": "Popular",
    "stock": 15,
    "image": "/products/all-in-one-iot-grove-kit-arduino-mega-green.jpg",
    "images": [
      "/products/all-in-one-iot-grove-kit-arduino-mega-green.jpg",
      "/products/all-in-one-iot-grove-kit-arduino-mega-blue.png"
    ],
    "description": "The All in One IoT Grove kit (Arduino Mega) provides exceptional I/O expansion combined with rapid modular prototyping capabilities. Designed around the robust ATmega2560 architecture, this complete kit integrates long-range LoRa wireless communication, SIMCom A7672S 4G LTE cellular data transfer, Free Space Optics (FSO) laser transmitter & phototransistor receiver, onboard BMP180/BMP280 barometric sensing, 0.96\" I2C OLED display, microSD data logging, LM386 audio amplification, and status indicator LEDs for high-channel robotics, industrial data collection, and remote telecommunication hubs.",
    "specs": "[Specification of the Main Arduino Mega Controller]\n• Operating Voltage: 5V\n• Input Voltage (recommended): 7-12V\n• Input Voltage (limit): 6-20V\n• Digital I/O Pins: 54 (of which 15 provide PWM output)\n• Analog Input Pins: 16\n• DC Current per I/O Pin: 20 mA\n• DC Current for 3.3V Pin: 50 mA\n• Flash Memory: 256 KB of which 8 KB used by bootloader\n• SRAM: 8 KB\n• EEPROM: 4 KB\n• Clock Speed: 16 MHz\n\n[Specification of SIMCom A7672S 4G Module]\n• Cellular Standard: LTE Cat-1, roughly 10 Mbps down and 5 Mbps up, with 2G fallback depending on variant\n• SIM & Antennas: Nano or micro SIM slot, main and auxiliary u.FL antenna connectors\n• Interfaces: UART/AT-command interface to the ESP32, plus a micro-USB port and 3.5 mm audio jack on the breakout\n• Power Design: Onboard regulator and bulk capacitors, since the modem draws current spikes up to about 2 A\n• Regional Variant: Check the full part number on the sticker, because supported LTE bands vary by variant (the India variant is the A7672S-LASE)\n\n[Specification of Long-Range Radio LoRa]\n• Module Class: RF-96 class module on an adaptor board with an SMA antenna connector\n• Control & Range: Typically SPI-controlled, with a range of several km line-of-sight\n• Frequency Bands: Check the frequency printed on the module (433, 868 or 915 MHz). India's license-free band is 865–867 MHz\n• Operating Voltage: 3.3Volt operated\n\n[Specification of Inbuilt Sensors on the Board]\n• Barometric Pressure: BMP180/BMP280-type module (GY-68) | I2C, 300–1100 hPa, 3.3 V\n\n[Specification of OLED Display & Other Actuators in Kit]\n• OLED: 0.96\" SSD1306, 128×64, I2C (GND, VDD, SCK, SDA)\n• SD Card Reader: SPI microSD module for data logging\n• Audio Amplifier: LM386-based module with a gain trimmer and screw-terminal speaker output, powered at 5-12 V\n• LEDs: Red and green status LEDs, plus a red indicator in the FSO section\n\n[Specification of FSO (Laser and Phototransistor)]\n• Laser Output Power: 5mW\n• Laser Wavelength: 650nm laser\n• Laser Working Voltage: 3V – 5V\n• Laser Operating Current: <40mA\n• Laser Shape & Color: Red Dot\n• Laser Working Temp: -10 ~ 40 DegC\n• Laser Housing Material: Copper\n• Laser Dimensions: 6 x 18 mm (diameter x length)\n• Laser Outer Diameter: 6mm\n• Phototransistor Mounting Type: Through Hole\n• Collector to Emitter Breakdown Voltage: 45V\n• Collector to Base Breakdown Voltage: 45V\n• Emitter to Base Breakdown Voltage: 5V\n• On-State Collector Current: 0.5mA\n• Reception Angle: ±10°\n• Operating Temperature Range (°C): -65 to 125"
  },
  {
    "id": 4,
    "name": "Auto – Alligned FSO module",
    "category": "Optical Communication",
    "price": "₹18,499",
    "mrp": "₹22,999",
    "badge": "Cutting-Edge",
    "stock": 8,
    "image": "https://robocraze.com/cdn/shop/products/sku099871f1.jpg?v=1743775752",
    "images": [
      "https://robocraze.com/cdn/shop/products/sku099871f1.jpg?v=1743775752"
    ],
    "description": "The Auto – Alligned FSO module is an advanced optical wireless communication system engineered with high-precision closed-loop automated beam tracking. Utilizing a heavy-duty 2-axis metal gear gimbal servo mechanism alongside a 5-in-1 phototransistor array, this module dynamically detects and compensates for atmospheric drift, vibrations, and thermal misalignment. Ideal for secure, line-of-sight laser communication links, defense telemetry, and high-frequency optical data transmission experiments.",
    "specs": "[Specifications of 2 Axis Gimbal Servo Motor]\n• Operating Voltage: 4.8V to 7.2V DC\n• Stall Torque (4.8V): 9.4 kg/cm (130.5 oz/in)\n• Stall Torque (6.0V): 11.0 kg/cm (152.8 oz/in)\n• Operating Speed (4.8V): 0.19 sec/60 degrees (No load)\n• Operating Speed (6.0V): 0.15 sec/60 degrees (No load)\n• Rotation Angle: 360 Degrees (Continuous Rotation)\n• Gear Type: All Metal Gears\n• Bearing: Double Ball Bearing\n• Temperature Range: 10°C to +40°C\n• Dimensions: 40.7mm x 19.7mm x 42.9mm\n• Weight: 55g (approx. 65g with horns/wires)\n\n[Specification of FSO (Laser and Phototransistor)]\n• Laser Output Power: 5mW\n• Laser Wavelength: 650nm laser\n• Laser Working Voltage: 3V – 5V\n• Laser Operating Current: <40mA\n• Laser Shape & Color: Red Dot\n• Laser Working Temp: -10 ~ 40 DegC\n• Laser Housing Material: Copper\n• Laser Dimensions: 6 x 18 mm (diameter x length)\n• Laser Outer Diameter: 6mm\n\n[5-in-1 Phototransistor Specification]\n• Mounting Type: Through Hole\n• Collector to Emitter Breakdown Voltage: 45V\n• Collector to Base Breakdown Voltage: 45V\n• Emitter to Base Breakdown Voltage: 5V\n• On-State Collector Current: 0.5mA\n• Reception Angle: ±10°\n• Operating Temperature Range (°C): -65 to 125"
  },
  {
    "id": 5,
    "name": "VLC/FSO Hybrid Optical Communication Kit",
    "category": "Optical Communication",
    "price": "₹24,999",
    "mrp": "₹29,999",
    "badge": "Research Grade",
    "stock": 6,
    "image": "https://quartzcomponents.com/cdn/shop/files/qc0523_new_1.png?v=1798462010",
    "images": [
      "https://quartzcomponents.com/cdn/shop/files/qc0523_new_1.png?v=1798462010"
    ],
    "description": "Unlock the potential of light-based data transmission with our advanced VLC/FSO Hybrid Optical Communication Kit. Engineered for researchers, educators, and IoT developers, this module seamlessly combines Visible Light Communication (LiFi) and Free Space Optics (FSO) into a single, highly efficient package. Whether you are building secure communication links in RF-restricted environments or developing cutting-edge smart systems, this kit delivers reliable, directional optical connectivity.\n\nKey Features:\n• Seamless Integration: Features built-in RS232 to TTL logic level conversion (utilizing a MAX232-type architecture) for effortless pairing with microcontrollers, PCs, and standard serial interfaces.\n• Optimized for Safety and Efficiency: The 5mW, 650nm red dot laser provides a clear, visible transmission beam while remaining highly energy efficient at under 40mA.\n• Industrial Durability: Housed in a premium copper casing, ensuring excellent thermal management and long-lasting durability.\n\nIdeal for academic research, RF-restricted environment communication, and advanced optical IoT prototyping.",
    "specs": "[Communication & Interface]\n• Technology Type: Hybrid LiFi-FSO\n• Logic Conversion: RS232 to TTL logic level conversion (MAX232-type architecture)\n• Logic Level: Approximately 5 V TTL\n\n[Power Requirements]\n• Main System Power: 5V operated\n• Laser Working Voltage: 3V – 5V\n• Operating Current: <40mA\n\n[Optical & Laser Details]\n• Laser Wavelength: 650nm laser\n• Output Power: 5mW\n• Laser Shape & Color: Red Dot\n\n[Mechanical & Environmental Limits]\n• Housing Material: Copper\n• Dimensions: 6 x 18 mm (diameter x length)\n• Outer Diameter: 6mm\n• Working Temperature: -10 ~ 40 DegC"
  },
  {
    "id": 6,
    "name": "Channel Relay Module",
    "category": "Modules",
    "price": "₹349",
    "mrp": "₹599",
    "badge": "",
    "stock": 45,
    "image": "https://components101.com/sites/default/files/components/5V-4-Channel-Relay-Module.jpg",
    "images": [
      "https://components101.com/sites/default/files/components/5V-4-Channel-Relay-Module.jpg"
    ],
    "description": "4-Channel Relay Module designed for safe, optocoupler-isolated switching of high-power AC and DC loads with microcontrollers such as Arduino, ESP32, and Raspberry Pi. Features screw terminals, status LEDs, and a JD-VCC power isolation jumper to keep logic lines protected from inductive back-EMF.",
    "specs": "Coil Voltage: 5 V DC (12 V and 24 V versions exist)\nRelays: SRD-05VDC-SL-C or similar, one per channel\nContact Rating: 10 A at 250 VAC or 30 VDC\nContacts: COM, NO, NC per channel, via screw terminals\nTrigger Logic: Usually active LOW. Some modules are active HIGH\nTrigger Current: About 15–20 mA per channel\nIsolation: Optocoupler, with a JD-VCC jumper to separate relay power from logic power\nIndicators: One LED per channel, plus a power LED\nDesign Note: Some boards need 5 V logic to trigger reliably. Check this when using an ESP32."
  },
  {
    "id": 7,
    "name": "MLX90614 (Non-Contact IR Thermometer)",
    "category": "Sensors",
    "price": "₹899",
    "mrp": "₹1,299",
    "badge": "Medical Grade",
    "stock": 25,
    "image": "https://robocraze.com/cdn/shop/products/MLX90614ESF_Sensor_Module.jpg?v=1743775242",
    "images": [
      "https://robocraze.com/cdn/shop/products/MLX90614ESF_Sensor_Module.jpg?v=1743775242"
    ],
    "description": "Infrared non-contact thermometer module powered by Melexis MLX90614. Designed for non-invasive surface and body temperature scanning with high thermal resolution. Communicates directly over digital I2C/SMBus, providing dual temperature readouts for both the targeted surface and ambient sensor environment.",
    "specs": "Supply Voltage: 3.3 V on the bare chip (BAA) or 5 V on regulated breakouts\nInterface: I2C / SMBus (default address 0x5A) and PWM\nObject Temperature Range: −70 to 380 °C\nAmbient Temperature Range: −40 to 125 °C\nAccuracy: About ±0.5 °C over 0–50 °C\nResolution: 0.02 °C\nField of View (FOV): 90° standard, with narrower variants available\nCurrent: About 1.5 mA"
  },
  {
    "id": 8,
    "name": "pH Sensor (Probe + Signal Board, e.g. PH-4502C)",
    "category": "Sensors",
    "price": "₹1,499",
    "mrp": "₹2,199",
    "badge": "Water Quality",
    "stock": 18,
    "image": "https://robocraze.com/cdn/shop/products/4_4_7637d738-47fd-4aa3-a42b-0e384d1bf18a.jpg?v=1743775556",
    "images": [
      "https://robocraze.com/cdn/shop/products/4_4_7637d738-47fd-4aa3-a42b-0e384d1bf18a.jpg?v=1743775556"
    ],
    "description": "High-precision analog pH testing module featuring a glass combination electrode probe connected via BNC socket to the PH-4502C signal conditioning amplifier. Suitable for real-time acidity and alkalinity measurement in hydroponics, aquaculture, laboratories, and automated pool monitoring.",
    "specs": "Supply Voltage: 5 V\npH Measurement Range: 0–14 pH\nMeasurement Accuracy: About ±0.1 pH at 25 °C\nSignal Output: Analog, about 2.5 V at pH 7\nProbe Type: BNC connector, glass electrode\nOperating Temperature: 0–80 °C\nResponse Time: About 1 minute\nCalibration: Offset and gain trimmers, using pH 4.0, 7.0 and 9.18 buffer solutions\nMaintenance Note: Keep the probe tip wet when stored."
  },
  {
    "id": 9,
    "name": "TDS Sensor (Analog, e.g. Gravity TDS)",
    "category": "Sensors",
    "price": "₹749",
    "mrp": "₹1,099",
    "badge": "",
    "stock": 30,
    "image": "https://dfimg.dfrobot.com/enshop/image/data/SEN0244/SEN0244_ShipList_06.jpg",
    "images": [
      "https://dfimg.dfrobot.com/enshop/image/data/SEN0244/SEN0244_ShipList_06.jpg"
    ],
    "description": "Analog Total Dissolved Solids (TDS) meter for testing water purity and cleanliness. Utilizes an AC excitation signal on the probe needles to minimize polarization resistance, producing a stable analog voltage proportional to dissolved ionic conductivity in parts per million (ppm).",
    "specs": "Supply Voltage: 3.3–5.5 V\nOutput Signal: Analog, 0–2.3 V\nMeasurement Range: 0–1000 ppm\nAccuracy: About ±10 % of full scale at 25 °C\nCurrent: 3–6 mA\nProbe Construction: Waterproof two-electrode probe with an AC excitation signal (reduces electrode polarization)\nUsage Note: Needs temperature compensation for accurate readings."
  },
  {
    "id": 10,
    "name": "Turbidity Sensor (e.g. SEN0189)",
    "category": "Sensors",
    "price": "₹899",
    "mrp": "₹1,399",
    "badge": "",
    "stock": 22,
    "image": "https://www.mouser.in/images/dfrobot/images/SEN0189_SPL.jpg",
    "images": [
      "https://www.mouser.in/images/dfrobot/images/SEN0189_SPL.jpg"
    ],
    "description": "Water turbidity detection sensor designed to monitor suspended particulates, silt, and cloudiness in liquid solutions using optical light scattering. Provides both linear analog outputs for precise micro-NTU calculations and a potentiometer-tuned digital threshold output for trigger events.",
    "specs": "Supply Voltage: 5 V DC\nCurrent: About 30 mA\nOutputs: Analog 0–4.5 V and a digital threshold output\nResponse Time: Under 500 ms\nOperating Temperature: 5–90 °C\nMeasurement Principle: An IR LED and phototransistor measure light scattering. Clearer water gives a higher voltage, around 4.2 V in clean water\nWaterproofing Note: Only the probe is waterproof, so keep the connector end dry."
  },
  {
    "id": 11,
    "name": "IR Obstacle Sensor",
    "category": "Sensors",
    "price": "₹129",
    "mrp": "₹249",
    "badge": "",
    "stock": 50,
    "image": "https://components101.com/sites/default/files/components/IR-Sensor-Module.jpg",
    "images": [
      "https://components101.com/sites/default/files/components/IR-Sensor-Module.jpg"
    ],
    "description": "Compact infrared reflective proximity and obstacle avoidance sensor. Features an IR emitter and detector pair coupled with an LM393 comparator chip. Detection distance is smoothly tuned with a multi-turn trimmer, triggering an active LOW digital signal and indicator LED upon obstacle encounter.",
    "specs": "Supply Voltage: 3.3–5 V\nDetection Range: About 2–30 cm, adjustable with the potentiometer\nDetection Angle: About 35°\nComparator IC: LM393\nOutput Signal: Digital, active LOW when an obstacle is detected\nCurrent: About 20 mA\nIndicators: Power and output LEDs\nOperational Note: Detection range depends on the reflectivity of the surface. Dark surfaces reduce range, and sunlight causes interference."
  },
  {
    "id": 12,
    "name": "Ultrasonic Sensor (HC-SR04)",
    "category": "Sensors",
    "price": "₹149",
    "mrp": "₹299",
    "badge": "Best Seller",
    "stock": 60,
    "image": "https://robocraze.com/cdn/shop/files/Robocraze_TIFSS0171.webp?v=1798538159",
    "images": [
      "https://robocraze.com/cdn/shop/files/Robocraze_TIFSS0171.webp?v=1798538159"
    ],
    "description": "Popular ultrasonic non-contact ranging sensor for robots, water tank level gauges, and proximity alarms. Transmits 40 kHz sound waves through dual sonic transducers and produces an echo pulse whose duration correlates directly to target distance with millimeter resolution.",
    "specs": "Supply Voltage: 5 V DC\nCurrent: About 15 mA\nOperating Frequency: 40 kHz\nDistance Range: 2–400 cm\nAccuracy: About 3 mm\nMeasuring Angle: About 15°\nTrigger Signal: 10 µs HIGH pulse\nOutput: Echo pulse width proportional to distance\nPinout: VCC, TRIG, ECHO, GND\nVoltage Level Note: The ECHO pin outputs 5 V, so use a voltage divider with a 3.3 V ESP32."
  },
  {
    "id": 13,
    "name": "PIR Motion Sensor (HC-SR501)",
    "category": "Sensors",
    "price": "₹189",
    "mrp": "₹349",
    "badge": "",
    "stock": 40,
    "image": "https://components101.com/sites/default/files/components/HC-SR501-PIR-Sensor.jpg",
    "images": [
      "https://components101.com/sites/default/files/components/HC-SR501-PIR-Sensor.jpg"
    ],
    "description": "Pyroelectric infrared human body motion detector module based on the BISS0001 IC and a wide-angle segmented Fresnel lens. Features dual potentiometers for sensitivity and delay adjustments, along with a hardware jumper to toggle between single and repeatable trigger modes.",
    "specs": "Supply Voltage: 4.5–20 V DC\nQuiescent Current: Under 60 µA\nOutput Voltage: 3.3 V HIGH when motion is detected\nDetection Range: 3–7 m, adjustable\nDetection Angle: Under 120°\nDelay Time: 0.3 s to about 200 s, adjustable\nBlock Time: About 2.5 s\nTrigger Modes: Single or repeatable, set with a jumper\nOperating Temperature: −15 to 70 °C\nWarm-up Note: Needs 30–60 s of warm-up after power-on."
  },
  {
    "id": 14,
    "name": "MQ Gas Sensors (Series)",
    "category": "Sensors",
    "price": "₹299",
    "mrp": "₹499",
    "badge": "Popular",
    "stock": 35,
    "image": "https://kitsguru.com/cdn/shop/files/MQ-2SmokeLPGButaneHydrogenGasSensorDetectorModule_2.jpg",
    "images": [
      "https://kitsguru.com/cdn/shop/files/MQ-2SmokeLPGButaneHydrogenGasSensorDetectorModule_2.jpg"
    ],
    "description": "Versatile tin-dioxide (SnO2) heated semiconductor electrochemical gas sensor series. Changes internal resistance in the presence of combustible gases, smoke, carbon monoxide, or volatile organic compounds. Includes onboard LM393 comparator for digital alarm triggering plus an analog raw reading pin.",
    "specs": "Sensing Principle: Heated SnO2 semiconductor sensing element\nHeater Voltage: 5 V ± 0.1 V\nHeater Current: About 150 mA, roughly 800 mW\nOutputs: Analog and digital (LM393 threshold) on the module\nOperating Conditions: −20 to 50 °C, below 95 % RH\nPreheat Duration: 24–48 hours initially, then a few minutes before each use\nCalibration: Each type needs calibration in clean air to find its R0 value\nCommon Models:\n• Model MQ-2: Detects LPG, propane, hydrogen, smoke; Typical range: 200–10000 ppm\n• Model MQ-7: Detects Carbon monoxide; Typical range: 10–500 ppm (Needs a heater cycle of 5 V and 1.4 V for best CO sensing)\n• Model MQ-136: Detects Air quality: NH3, benzene, alcohol, CO2; Typical range: 10–1000 ppm\nIdentification: The model number is printed directly on the sensor metal can."
  },
  {
    "id": 15,
    "name": "SHT10 (Temperature and Humidity)",
    "category": "Sensors",
    "price": "₹799",
    "mrp": "₹1,199",
    "badge": "",
    "stock": 20,
    "image": "https://www.adafruit.com/images/480x360/1298-09.jpg",
    "images": [
      "https://www.adafruit.com/images/480x360/1298-09.jpg"
    ],
    "description": "Digital relative humidity and temperature sensor probe manufactured by Sensirion. Features calibrated CMOSens technology for high accuracy, seamless dew-point computation, and long-term durability in outdoor monitoring, greenhouse climate control, and soil condition analysis.",
    "specs": "Manufacturer: Sensirion\nSupply Voltage: 2.4–5.5 V\nInterface: Digital two-wire serial (DATA and SCK). It is not I2C compatible.\nHumidity Range: 0–100 % RH\nHumidity Accuracy: ±4.5 % RH\nHumidity Resolution: 0.05 % RH (12-bit)\nTemperature Range: −40 to 123.8 °C\nTemperature Accuracy: ±0.5 °C at 25 °C\nTemperature Resolution: 0.01 °C (14-bit)\nCurrent: About 550 µA while measuring, 0.3 µA in sleep\nForm Factor Note: Often sold as a probe with a protective filter cap."
  },
  {
    "id": 16,
    "name": "ECG Sensor (AD8232 Module)",
    "category": "Sensors",
    "price": "₹899",
    "mrp": "₹1,499",
    "badge": "Biomedical",
    "stock": 16,
    "image": "https://cdn.sparkfun.com/r/600-600/assets/parts/9/3/4/4/12650-01.jpg",
    "images": [
      "https://cdn.sparkfun.com/r/600-600/assets/parts/9/3/4/4/12650-01.jpg"
    ],
    "description": "Integrated analog front-end biopotential heart-rate monitoring module based on the Analog Devices AD8232 chip. Extracts and conditions weak cardiac electrical signals while rejecting noise and motion artifacts. Comes complete with a 3-lead biomedical electrode cable and snap connectors for educational and maker health wearables.",
    "specs": "Supply Voltage: 3.3 V (chip range 2.0–3.5 V)\nSensor Type: Single-lead heart-rate monitor front end\nSystem Gain: 100\nFiltering: High-pass at about 0.5 Hz and low-pass at about 40 Hz\nCMRR: 80 dB\nOutput Format: Analog voltage signal\nPinout: GND, 3.3V, OUTPUT, LO−, LO+, SDN\nLeads-Off Detection: LO+ and LO− pins\nElectrode Interface: 3.5 mm jack with a 3-lead cable\nCurrent: About 170 µA\nSafety & Power Note: For learning and hobby use, not for medical diagnosis. Battery power gives cleaner signals."
  },
  {
    "id": 17,
    "name": "DS18B20 (Digital Temperature Sensor)",
    "category": "Sensors",
    "price": "₹199",
    "mrp": "₹349",
    "badge": "",
    "stock": 45,
    "image": "https://kitsguru.com/cdn/shop/files/ds18b20-waterproof-temperature-sensor-probe-1m-1_2048x.jpg?v=1764325035",
    "images": [
      "https://kitsguru.com/cdn/shop/files/ds18b20-waterproof-temperature-sensor-probe-1m-1_2048x.jpg?v=1764325035"
    ],
    "description": "Maxim Dallas DS18B20 high-accuracy digital thermometer encapsulated in a waterproof stainless steel probe with flexible cable. Utilizes the 1-Wire protocol where multiple sensors share a single microcontroller data pin, each identified by an indelible factory-lasered 64-bit ROM code.",
    "specs": "Supply Voltage: 3.0–5.5 V\nInterface: 1-Wire, with a 4.7 kΩ pull-up resistor on the data line\nTemperature Range: −55 to +125 °C\nAccuracy: ±0.5 °C from −10 to +85 °C\nResolution: Programmable 9 to 12 bit (0.5 °C down to 0.0625 °C)\nConversion Time: Up to 750 ms at 12-bit\nUnique ID: Each sensor has a 64-bit ROM code, so many can share one wire\nFeatures: User-defined non-volatile alarm thresholds and parasitic power mode\nPackage: TO-92, or a waterproof stainless-steel probe with a cable"
  },
  {
    "id": 18,
    "name": "DHT11 (Temperature and Humidity)",
    "category": "Sensors",
    "price": "₹199",
    "mrp": "₹349",
    "badge": "",
    "stock": 50,
    "image": "https://quartzcomponents.com/cdn/shop/files/DHT11-Digital-Temperature-and-Humidity-Sensor.jpg",
    "images": [
      "https://quartzcomponents.com/cdn/shop/files/DHT11-Digital-Temperature-and-Humidity-Sensor.jpg"
    ],
    "description": "Compact digital temperature and relative humidity composite sensor with pre-calibrated digital signal output. Integrates a resistive-type humidity component and an NTC temperature testing element connected to an onboard 8-bit microcontroller for fast, noise-resistant readings.",
    "specs": "Supply Voltage: 3–5.5 V\nInterface: Proprietary single-wire digital\nHumidity Range: 20–90 % RH, accuracy ±5 %\nTemperature Range: 0–50 °C, accuracy ±2 °C\nResolution: 1 % RH and 1 °C"
  },
  {
    "id": 19,
    "name": "IoT Kit ESP-32 PCB",
    "category": "PCB",
    "price": "₹10",
    "mrp": "₹13",
    "badge": "",
    "stock": 38,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/224.png?v=1743774893",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/224.png?v=1743774893",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/128_8db92269-5ded-4450-ac9f-c0cf25a536b3.png?v=1766557913",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_ESP32_CP2104_Wireless_Development_Board_D1_LOLIN32_6d3b0f71-8dcb-484c-9191-bfa4a2704545.png?v=1752209264",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/51wy76q0icl_e36eddcd-6c05-4f3a-8279-bffebf1ed2aa.jpg?v=1743775624"
    ],
    "description": "IoT Kit ESP-32 PCB",
    "specs": "Material ID: IOT-PCB-00001\nCategory: PCB\nUnit: pcs"
  },
  {
    "id": 20,
    "name": "PCB for Lora Module",
    "category": "PCB",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 50,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/10x-diy-prototype-paper-pcb-universal-experiment-matrix-circuit-board-5x7cm-cfeg-11651.jpg?v=1743775629",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/10x-diy-prototype-paper-pcb-universal-experiment-matrix-circuit-board-5x7cm-cfeg-11651.jpg?v=1743775629",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/SX1278_LoRa_Module.png?v=1743773678",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_e143a641-8ef7-4465-976f-963414eaa91b.png?v=1743775630",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/VeroBoard_2X3_d4f0a6af-c177-4b49-b168-fa290a971c5b.png?v=1743773944"
    ],
    "description": "LoRa transceiver for long-range, low-power",
    "specs": "Material ID: IOT-PCB-00002\nCategory: PCB\nUnit: pcs"
  },
  {
    "id": 21,
    "name": "LED Halogin Light",
    "category": "Other",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 1,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/5V_LED_Traffic_Light_Module.png?v=1762931309",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/5V_LED_Traffic_Light_Module.png?v=1762931309",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_42b82dcf-7ea1-437f-baad-72db3dc49f12.png?v=1743772752",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/106.png?v=1743775278",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/sku_512453_1.jpg?v=1743775107"
    ],
    "description": "LED Halogin Light",
    "specs": "Material ID: IOT-OTH-00001\nCategory: Other\nUnit: pcs"
  },
  {
    "id": 22,
    "name": "HP Catridge",
    "category": "Other",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 1,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/511qjevranl._sx342.jpg?v=1743775559",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/511qjevranl._sx342.jpg?v=1743775559",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/6-1.jpg?v=1743774965"
    ],
    "description": "Catridge for HP Printing Machine",
    "specs": "Material ID: IOT-OTH-00002\nCategory: Other\nUnit: pcs"
  },
  {
    "id": 23,
    "name": "Canon Catridge",
    "category": "Other",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 4,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/6-1.jpg?v=1743774965",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/6-1.jpg?v=1743774965"
    ],
    "description": "Catridge for Canon Printing Machine",
    "specs": "Material ID: IOT-OTH-00003\nCategory: Other\nUnit: pcs"
  },
  {
    "id": 24,
    "name": "Line Following Car",
    "category": "IoT Kits",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 1,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/9_4e154051-e6f4-4663-b54b-2e4d1f9cf102.png?v=1743774296",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/9_4e154051-e6f4-4663-b54b-2e4d1f9cf102.png?v=1743774296",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_dccdc583-480c-4a67-b345-879a260ef144.jpg?v=1743775468",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/IR_Sensors_Array_for_Line_Follower_robocraze.png?v=1743774387",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/htb1rgbhxqfb_ujksne1q6ze4xxac.jpg?v=1743775476"
    ],
    "description": "Line Following Car is an autonomous robotic vehicle",
    "specs": "Material ID: IOT-KIT-00001\nCategory: IoT Kits\nUnit: pcs"
  },
  {
    "id": 25,
    "name": "Water Sprinkling Robot",
    "category": "IoT Kits",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 1,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0171.webp?v=1798538159",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0171.webp?v=1798538159",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_100_RPM_BO_motor.jpg?v=1757420098",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/51ic74ewo8l._sl1100.jpg?v=1743774379",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/TIFKT0105.png?v=1758629266"
    ],
    "description": "Water Sprinkling Robot is an automated robotic system",
    "specs": "Material ID: IOT-KIT-00002\nCategory: IoT Kits\nUnit: pcs"
  },
  {
    "id": 26,
    "name": "Anemometer Sensor",
    "category": "Sensors",
    "price": "₹7,849",
    "mrp": "₹9,811",
    "badge": "",
    "stock": 4,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0154.webp?v=1798509897",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0154.webp?v=1798509897",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/new_products_24.png?v=1754390461",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/flex.jpg?v=1743775753",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/28_15d07eca-a7a4-4f19-948b-3d5f2b705407.png?v=1743775505"
    ],
    "description": "Anemometer Sensor is a device used to measure wind speed and airflow in weather monitoring",
    "specs": "Material ID: EWS-SE-013\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 27,
    "name": "Bread Board",
    "category": "Accessories",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 10,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/wfx_4_7efb13c8-115e-4da1-b53b-fefb04c38e6a.jpg?v=1743775641",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/wfx_4_7efb13c8-115e-4da1-b53b-fefb04c38e6a.jpg?v=1743775641",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/Solderless_Breadboard.jpg?v=1743773947",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/GL12_840_Points_Breadboard.png?v=1743775778",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/new-140pcs-u-shape-solderless-breadboard-jumper-cable-wire-kit-box-for-arduino-shield.jpg_640x640_941ec991-80ed-40f4-ac31-e405b1baa6f1.jpg?v=1743775542"
    ],
    "description": "Bread Board is a reusable platform used for building and testing electronic circuits",
    "specs": "Material ID: IOT-ACC-00001\nCategory: Accessories\nUnit: pcs"
  },
  {
    "id": 28,
    "name": "Crossbow Box",
    "category": "Devices",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 1,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/2005_Empty_Plastic_Carry_Case_for_Electronics_Components_and_Tools_-_Robocraze.png?v=1783322477",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/2005_Empty_Plastic_Carry_Case_for_Electronics_Components_and_Tools_-_Robocraze.png?v=1783322477",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/2305_Empty_Plastic_Carry_Case_for_Electronics_Components_and_Tools_-_Robocraze.png?v=1783322722",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Gripx_Plastic_Tool_Box_with_Organizer_Pack_of_12.png?v=1779701812",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/2_58.png?v=1743775769"
    ],
    "description": "Crossbow Box is a protective enclosure used to house and secure electrical or electronic components",
    "specs": "Material ID: IOT-DEV-00001\nCategory: Devices\nUnit: pcs"
  },
  {
    "id": 29,
    "name": "Vahaankabach Module",
    "category": "IoT Kits",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 1,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFPS0455.webp?v=1798530737",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFPS0455.webp?v=1798530737",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFMC0103.webp?v=1798533195",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/voltage_sensor_module.jpg?v=1743775511",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/33_f0623be0-a39c-4d28-bddc-cd836cd49b5e.png?v=1743773168"
    ],
    "description": "Vahaankabach Module is an electronic safety and monitoring module designed for vehicle protection, tracking, and smart transportation applications.",
    "specs": "Material ID: IOT-KIT-00003\nCategory: IoT Kits\nUnit: pcs"
  },
  {
    "id": 30,
    "name": "D-Link Cable Tester",
    "category": "Other",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 1,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Dual_USB_Current_Voltage_Ammeter_Tester.png?v=1763580448",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Dual_USB_Current_Voltage_Ammeter_Tester.png?v=1763580448",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/4_Multitec_MT-100_Line_Tester.png?v=1754906049",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/4.8-6V_Servo_Motor_Tester.jpg?v=1727349031",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/TIFC00063_15.png?v=1743773181"
    ],
    "description": "D-Link Cable Tester is a device used to check the connectivity, continuity, and faults in network",
    "specs": "Material ID: IOT-OTH-00004\nCategory: Other\nUnit: pcs"
  },
  {
    "id": 31,
    "name": "Benchmark Fiber Opticslink(forx500)",
    "category": "Devices",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 1,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_b07ff5e9-4c0b-4056-a3ed-8e10bc9021ea.png?v=1747035412",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_b07ff5e9-4c0b-4056-a3ed-8e10bc9021ea.png?v=1747035412",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_e455f5ac-d693-4530-a543-5554b8c0fe4c.png?v=1787058067"
    ],
    "description": "Benchmark Fiber Optics Link (FORX500) is a fiber optic communication device used for high-speed and reliable data transmission over optical fiber networks.",
    "specs": "Material ID: IOT-DEV-00002\nCategory: Devices\nUnit: pcs"
  },
  {
    "id": 32,
    "name": "Benchmark Fiber Opticslink(forx500mini)",
    "category": "Devices",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 1,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_b07ff5e9-4c0b-4056-a3ed-8e10bc9021ea.png?v=1747035412",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_b07ff5e9-4c0b-4056-a3ed-8e10bc9021ea.png?v=1747035412",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_e455f5ac-d693-4530-a543-5554b8c0fe4c.png?v=1787058067"
    ],
    "description": "Benchmark Fiber Optics Link (FORX500 Mini) is a compact fiber optic communication device designed for fast and secure data transmission in networking applications",
    "specs": "Material ID: IOT-DEV-00003\nCategory: Devices\nUnit: pcs"
  },
  {
    "id": 33,
    "name": "Benchmark Fiber Opticslink(forx300)",
    "category": "Devices",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 1,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_b07ff5e9-4c0b-4056-a3ed-8e10bc9021ea.png?v=1747035412",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_b07ff5e9-4c0b-4056-a3ed-8e10bc9021ea.png?v=1747035412",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_e455f5ac-d693-4530-a543-5554b8c0fe4c.png?v=1787058067"
    ],
    "description": "Benchmark Fiber Optics Link (FORX300) is a fiber optic transmission device used to provide stable and high-speed communication over optical fiber networks",
    "specs": "Material ID: IOT-DEV-00004\nCategory: Devices\nUnit: pcs"
  },
  {
    "id": 34,
    "name": "Benchmark Fiber Opticslink(forx300)Mini",
    "category": "Devices",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 1,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_b07ff5e9-4c0b-4056-a3ed-8e10bc9021ea.png?v=1747035412",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_b07ff5e9-4c0b-4056-a3ed-8e10bc9021ea.png?v=1747035412",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_e455f5ac-d693-4530-a543-5554b8c0fe4c.png?v=1787058067"
    ],
    "description": "Benchmark Fiber Optics Link (FORX300) is a fiber optic transmission device used to provide stable and high-speed communication over optical fiber networks",
    "specs": "Material ID: IOT-DEV-00005\nCategory: Devices\nUnit: pcs"
  },
  {
    "id": 35,
    "name": "Benchmark Fiber Opticslink(forx200)",
    "category": "Devices",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 1,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_b07ff5e9-4c0b-4056-a3ed-8e10bc9021ea.png?v=1747035412",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_b07ff5e9-4c0b-4056-a3ed-8e10bc9021ea.png?v=1747035412",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_e455f5ac-d693-4530-a543-5554b8c0fe4c.png?v=1787058067"
    ],
    "description": "Benchmark Fiber Optics Link (FORX200) is a fiber optic transmission device used to provide stable and high-speed communication over optical fiber networks",
    "specs": "Material ID: IOT-DEV-00006\nCategory: Devices\nUnit: pcs"
  },
  {
    "id": 36,
    "name": "Benchmark Power Supply(PSD-15)",
    "category": "Devices",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 3,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/7_a1ae9967-6067-4a7e-9020-138db7fc0c0b.png?v=1743775508",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/7_a1ae9967-6067-4a7e-9020-138db7fc0c0b.png?v=1743775508",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/59.png?v=1743775385",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/4_12V_15A_Power_Supply_SMPS.png?v=1782302796",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/26_c90d4da7-4210-4c4a-8eab-71e265fe6c8d.png?v=1743773128"
    ],
    "description": "Benchmark Power Supply (PSD-15) is a regulated laboratory DC power supply",
    "specs": "Material ID: IOT-DEV-00007\nCategory: Devices\nUnit: pcs"
  },
  {
    "id": 37,
    "name": "Benchmark Power Supply(LAN-TPS)",
    "category": "Devices",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 1,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/7_a1ae9967-6067-4a7e-9020-138db7fc0c0b.png?v=1743775508",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/7_a1ae9967-6067-4a7e-9020-138db7fc0c0b.png?v=1743775508",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/59.png?v=1743775385",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/4_12V_15A_Power_Supply_SMPS.png?v=1782302796",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/26_c90d4da7-4210-4c4a-8eab-71e265fe6c8d.png?v=1743773128"
    ],
    "description": "Benchmark Power Supply (LAN-TPS) is a laboratory training power supply",
    "specs": "Material ID: IOT-DEV-00008\nCategory: Devices\nUnit: pcs"
  },
  {
    "id": 38,
    "name": "WaterPump(RollerGold)",
    "category": "Actuators",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 1,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFMC0092.webp?v=1798532271",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFMC0092.webp?v=1798532271",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFMC0179.webp?v=1798462955",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/3_967b8bcc-2d4c-45b1-92a0-c7b4adde3601.png?v=1743773558",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/108.jpg?v=1743774836"
    ],
    "description": "Water Pump (RollerGold) is an electric water pump used to transfer or circulate water efficiently in domestic",
    "specs": "Material ID: IOT-ACT-00001\nCategory: Actuators\nUnit: pcs"
  },
  {
    "id": 39,
    "name": "WaterPump(Lexpure)",
    "category": "Actuators",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 1,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFMC0092.webp?v=1798532271",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFMC0092.webp?v=1798532271",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFMC0179.webp?v=1798462955",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/3_967b8bcc-2d4c-45b1-92a0-c7b4adde3601.png?v=1743773558",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/108.jpg?v=1743774836"
    ],
    "description": "Water Pump (Lexpure) is an electric water pump designed for efficient water transfer",
    "specs": "Material ID: IOT-ACT-00002\nCategory: Actuators\nUnit: pcs"
  },
  {
    "id": 40,
    "name": "3D Printer +Accessories",
    "category": "Equipment",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 1,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/Smoothrod.png?v=1743774699",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/Smoothrod.png?v=1743774699",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_bf8e0c40-43b7-4fc1-a566-80724cde192f.png?v=1744280829",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_6239d908-9b83-4d01-bc44-b3a2e1bf05ac.png?v=1744280733",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/21_d43bbff1-a7db-4e1b-8e8f-b8ce645f80ee.png?v=1743773411"
    ],
    "description": "3D Printer with Accessories is a digital fabrication device with supporting accessories",
    "specs": "Material ID: IOT-EQU-00001\nCategory: Equipment\nUnit: pcs"
  },
  {
    "id": 41,
    "name": "Soldering Station",
    "category": "Equipment",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 1,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Noel_12V_DC_Micro_Soldering_Iron_Pen.png?v=1745828339",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Noel_12V_DC_Micro_Soldering_Iron_Pen.png?v=1745828339",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_d2482538-56fe-4abf-850b-bd48851c50e2.png?v=1743773695",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/49_186d9002-cd6a-4fd8-9668-1515ab56ece2.png?v=1766470692",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/TIFC00063_6.png?v=1743773210"
    ],
    "description": "Soldering Station is an electronic workstation used for precise soldering",
    "specs": "Material ID: IOT-EQU-00002\nCategory: Equipment\nUnit: pcs"
  },
  {
    "id": 42,
    "name": "Printer Canon",
    "category": "Equipment",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 1,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Bambu_Lab_A1_Combo_3D_Printer_with_AMS_Lite.webp?v=1797403611",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Bambu_Lab_A1_Combo_3D_Printer_with_AMS_Lite.webp?v=1797403611",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/21_d43bbff1-a7db-4e1b-8e8f-b8ce645f80ee.png?v=1743773411",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_Bambu_Lab_P1S_3D_Printer_Combo.png?v=1753946612",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/5_Bambu_Lab_A1_Mini_3D_Printer.png?v=1753949951"
    ],
    "description": "Canon Printer is a printing device used to produce high-quality documents and images for home, office",
    "specs": "Material ID: IOT-EQU-00003\nCategory: Equipment\nUnit: pcs"
  },
  {
    "id": 43,
    "name": "Old Printer",
    "category": "Equipment",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 1,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/RP203_12v_58mm_Panel_Thermal_Printer.png?v=1786360203",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/RP203_12v_58mm_Panel_Thermal_Printer.png?v=1786360203",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Bambu_Lab_A1_Combo_3D_Printer_with_AMS_Lite.webp?v=1797403611",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/5_Bambu_Lab_A1_Mini_3D_Printer.png?v=1753949951",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_Bambu_Lab_P1S_3D_Printer_Combo.png?v=1753946612"
    ],
    "description": "Printer is a printing device used to produce high-quality documents and images for home, office",
    "specs": "Material ID: IOT-EQU-00004\nCategory: Equipment\nUnit: pcs"
  },
  {
    "id": 44,
    "name": "Battery Holder",
    "category": "Power",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_d3869c1c-4444-4895-b75b-526a16abe6a8.png?v=1752208633",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_d3869c1c-4444-4895-b75b-526a16abe6a8.png?v=1752208633",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/56-Copy.png?v=1743773164",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/It_sadjustable_soitsecurelyholdsbothphonesandtablets._2.png?v=1743774009",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_70f6e8e8-b696-419c-8ced-b226f3326a59.png?v=1743773542"
    ],
    "description": "Battery Holder is an electronic accessory used to securely hold and connect batteries within electrical and electronic circuits",
    "specs": "Material ID: IOT-POW-00001\nCategory: Power\nUnit: pcs"
  },
  {
    "id": 45,
    "name": "RFID Tag Card",
    "category": "Sensors",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/3915_0.jpg?v=1743775702",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/3915_0.jpg?v=1743775702",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/3915_0_1.jpg?v=1743775703",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/Num_3.png?v=1743774603",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/B-Type_RFID_Reader_Module_for_Android_Smartphones.png?v=1791280073"
    ],
    "description": "RFID Tag Card is a contactless identification card that uses radio frequency technology for access control",
    "specs": "Material ID: EWS-SE-008\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 46,
    "name": "NEO 6M GPS",
    "category": "Sensors",
    "price": "₹249",
    "mrp": "₹311",
    "badge": "",
    "stock": 10,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/478.webp?v=1798446004",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/478.webp?v=1798446004",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/WhatsApp_Image_2022-02-22_at_2.53.30_PM-removebg-preview_1a584e4e-b0ac-424c-b534-38ed15d01b9b.png?v=1743775255",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/9_4ca06813-e249-4d2b-b42e-289e9548c18c.png?v=1743773070",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/7Semi_L89HA_Multi-GNSS_Breakout_Module_b39e4366-2b5f-4471-a4be-41a057dcc37a.webp?v=1752208297"
    ],
    "description": "NEO-6M GPS Module is a satellite navigation module used to provide accurate location, speed",
    "specs": "Material ID: IOT-SEN-00003\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 47,
    "name": "Joystick Module",
    "category": "Sensors",
    "price": "₹249",
    "mrp": "₹311",
    "badge": "",
    "stock": 10,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/617jfacnfrl._sl1012.jpg?v=1743775747",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/617jfacnfrl._sl1012.jpg?v=1743775747",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Dual_PS2_Game_Joystick_Button_Module_Compatible_with_UNO_R3.png?v=1763634302",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/new_products_24.png?v=1754390461",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFMC0103.webp?v=1798533195"
    ],
    "description": "Joystick Module is an input control module used to detect directional movement and user interaction",
    "specs": "Material ID: IOT-SEN-00004\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 48,
    "name": "LM2596 Module",
    "category": "Sensors",
    "price": "₹549",
    "mrp": "₹686",
    "badge": "",
    "stock": 30,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/7_a1ae9967-6067-4a7e-9020-138db7fc0c0b.png?v=1743775508",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/7_a1ae9967-6067-4a7e-9020-138db7fc0c0b.png?v=1743775508",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/26_c90d4da7-4210-4c4a-8eab-71e265fe6c8d.png?v=1743773128",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/dc_3.jpg?v=1743775270",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/MP1584_Mini_LM2596_Step-Down.png?v=1793602757"
    ],
    "description": "LM2596 Module is a DC-to-DC buck converter module used to efficiently step down voltage for powering electronic circuits",
    "specs": "Material ID: IOT-SEN-00005\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 49,
    "name": "5V Relay Module",
    "category": "Actuators",
    "price": "₹149",
    "mrp": "₹186",
    "badge": "",
    "stock": 20,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_Channel_5V_Active_Low_Relay_Board.png?v=1793603652",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_Channel_5V_Active_Low_Relay_Board.png?v=1793603652",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/48_28a4e98b-ffea-4a41-95c1-f9efce3ba29b.png?v=1743775516",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/5V30A1-ChannelRelayModule.png?v=1743773937",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_6ef789cd-5c72-4a24-a5a1-42fe8f662478.png?v=1743775643"
    ],
    "description": "5V Relay Module is an electronic switching module that allows low-voltage microcontrollers to safely control high-voltage",
    "specs": "Material ID: IOT-ACT-00003\nCategory: Actuators\nUnit: pcs"
  },
  {
    "id": 50,
    "name": "Vibration Sensor",
    "category": "Sensors",
    "price": "₹49",
    "mrp": "₹61",
    "badge": "",
    "stock": 30,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/41sekyimebl.jpg?v=1743775548",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/41sekyimebl.jpg?v=1743775548",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Tilt_Sensor_Vibration_Alarm_Module_for_Arduino.png?v=1759730264",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_e798b7ed-6113-4113-903c-69507025545b.png?v=1747037486",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/AS5600_Magnetic_Rotary_Encoder_Sensor_Module.png?v=1793872201"
    ],
    "description": "Vibration Sensor is a sensor module used to detect vibrations, shocks, or movements in electronic",
    "specs": "Material ID: IOT-SEN-00006\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 51,
    "name": "TDS Sensor",
    "category": "Sensors",
    "price": "₹499",
    "mrp": "₹624",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/7Semi_TMP119_Digital_Temperature_Sensor_Mini_Module_High_Accuracy_0.08_C_I2C.png?v=1790245468",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/7Semi_TMP119_Digital_Temperature_Sensor_Mini_Module_High_Accuracy_0.08_C_I2C.png?v=1790245468",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/htb1m4jeael2gk0jszfmq6a7ixxas.jpg_q50.jpg?v=1743774608",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_Robocraze_TIFSS0055.webp?v=1798527937",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0154.webp?v=1798509897"
    ],
    "description": "TDS Sensor is a water quality sensor used to measure the total dissolved solids in water for purity",
    "specs": "Material ID: EWS-SE-011\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 52,
    "name": "PIR Sensor",
    "category": "Sensors",
    "price": "₹199",
    "mrp": "₹249",
    "badge": "",
    "stock": 30,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/318r6x5h6yl.jpg?v=1743774801",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/318r6x5h6yl.jpg?v=1743774801",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/18_d061be98-064d-4b22-8b22-abff5c6597d0.png?v=1767599046",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/56_4549b9e9-92de-4b4e-ace4-c06faa436b75.png?v=1767612554",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/31_c31776fb-ce52-457c-bbb7-67440426d08c.png?v=1767601327"
    ],
    "description": "PIR Sensor is a motion detection sensor used to detect human",
    "specs": "Material ID: EWS-SE-018\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 53,
    "name": "Soil Sensor",
    "category": "Sensors",
    "price": "₹8,450",
    "mrp": "₹10,563",
    "badge": "",
    "stock": 30,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0084.webp?v=1798459388",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0084.webp?v=1798459388",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_a84452cd-aeec-448b-b695-3f0e5fddef08.png?v=1743774777",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Soil_Moisture_Sensor_Plant_Watering_Alarm_Alerter.png?v=1763638926",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/9_1be19a54-3c56-49ac-a2f8-f3798c6a33c6.png?v=1765440327"
    ],
    "description": "Soil Moisture Sensor is a sensor module used to measure the moisture level in soil",
    "specs": "Material ID: IOT-SEN-00009\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 54,
    "name": "MQ2",
    "category": "Sensors",
    "price": "₹99",
    "mrp": "₹124",
    "badge": "",
    "stock": 30,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0068.webp?v=1798110656",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0068.webp?v=1798110656",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/mq2-sensor_1.jpg?v=1743775101",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0067.webp?v=1798112602",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/Pulse_38.png?v=1743775093"
    ],
    "description": "MQ-2 Gas Sensor is a gas detection sensor module used to detect smoke",
    "specs": "Material ID: IOT-SEN-00010\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 55,
    "name": "OLED Display",
    "category": "Sensors",
    "price": "₹179",
    "mrp": "₹224",
    "badge": "",
    "stock": 50,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFDP0002.webp?v=1798108126",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFDP0002.webp?v=1798108126",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/0.91_Blue_OLED_Display_Module.png?v=1787054330",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/97_e30d20ed-ed21-4e9f-96a7-24b5cb7b0886.png?v=1743774586",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/73007766_1_image-640x640_2eaea4b6-310d-4e5b-8cab-4bdb6f2f7c29.jpg?v=1743773495"
    ],
    "description": "OLED Display Module is a compact electronic display module used to show text, graphics",
    "specs": "Material ID: IOT-SEN-00011\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 56,
    "name": "Green PCB",
    "category": "PCB",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 100,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/10x-diy-prototype-paper-pcb-universal-experiment-matrix-circuit-board-5x7cm-cfeg-11651.jpg?v=1743775629",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/10x-diy-prototype-paper-pcb-universal-experiment-matrix-circuit-board-5x7cm-cfeg-11651.jpg?v=1743775629",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/31.png?v=1743775633",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_e143a641-8ef7-4465-976f-963414eaa91b.png?v=1743775630",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/VeroBoard_2X3_d4f0a6af-c177-4b49-b168-fa290a971c5b.png?v=1743773944"
    ],
    "description": "Green PCB is a printed circuit board with a green solder mask used to mechanically support",
    "specs": "Material ID: IOT-PCB-00003\nCategory: PCB\nUnit: pcs"
  },
  {
    "id": 57,
    "name": "HC-SR04 Ultrasonic",
    "category": "Sensors",
    "price": "₹79",
    "mrp": "₹99",
    "badge": "",
    "stock": 50,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0171.webp?v=1798538159",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0171.webp?v=1798538159",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/Ultrasonicsensor.png?v=1743773582",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/hc-sr04-ultrasonic-sensor-mounting-bracket-500x500.jpg?v=1743775013",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_91c6afd6-2241-48fe-a277-4d760dd99284.png?v=1743773630"
    ],
    "description": "HC-SR04 Ultrasonic Sensor is an ultrasonic sensor module used to measure distance and detect objects",
    "specs": "Material ID: IOT-SEN-00012\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 58,
    "name": "BMP180 Sensor",
    "category": "Sensors",
    "price": "₹44",
    "mrp": "₹55",
    "badge": "",
    "stock": 30,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/robu-1-6.jpg?v=1743775089",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/robu-1-6.jpg?v=1743775089",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/17.png?v=1743775474",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/GY-87_HW-290_10-DOF_Sensor_Module_MPU6050_Gyro_Accelerometer_HMC5883L_Compass_and_BMP180_Barometer.png?v=1795179424",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/74_e79adc38-e82f-4ee6-8a93-dd7425bc2f22.png?v=1743774795"
    ],
    "description": "BMP180 Sensor is a digital sensor module used to measure atmospheric pressure, altitude, and temperature in weather",
    "specs": "Material ID: IOT-SEN-00013\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 59,
    "name": "BH1750 Sensor",
    "category": "Sensors",
    "price": "₹109",
    "mrp": "₹136",
    "badge": "",
    "stock": 20,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/Capture_8627f4d2-8f17-48f8-836b-5bd74323bec4.png?v=1743774076",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/Capture_8627f4d2-8f17-48f8-836b-5bd74323bec4.png?v=1743774076",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0171.webp?v=1798538159",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0154.webp?v=1798509897",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/LM393_LDR_Sensor_d9a18258-c10d-4630-8061-7cdb5d78b4e1.png?v=1752209109"
    ],
    "description": "BH1750 Sensor is a digital light intensity sensor used to measure ambient light levels in automation, monitoring",
    "specs": "Material ID: IOT-SEN-00014\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 60,
    "name": "Water Temp Sensor",
    "category": "Sensors",
    "price": "₹1,449",
    "mrp": "₹1,811",
    "badge": "",
    "stock": 30,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/sensor-de-temperatura-ds18b20-prova-d-agua_1.jpg?v=1743775165",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/sensor-de-temperatura-ds18b20-prova-d-agua_1.jpg?v=1743775165",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/DS18B20_Waterproof_Temperature_Sensor_Probe_1m_Range_-7Semi.png?v=1748504569",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/7Semi_Analog_LM35_Temperature_Sensor_Probe_with_1M_Waterproof_Cable.png?v=1766051885",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/4pin-digital-thermal-thermistor-temperature-sensor-module-for-arduino-01.jpg?v=1743775721"
    ],
    "description": "Water Temperature Sensor is a sensor device used to measure the temperature of water",
    "specs": "Material ID: IOT-SEN-00015\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 61,
    "name": "Falme Sensor",
    "category": "Sensors",
    "price": "₹34",
    "mrp": "₹43",
    "badge": "",
    "stock": 30,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/7_8eebde1e-4f58-4802-8f5e-9c3c40629044.png?v=1743775512",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/7_8eebde1e-4f58-4802-8f5e-9c3c40629044.png?v=1743775512",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/12_8558d21a-84da-4aa1-8eeb-e7756c6bc6c7.jpg?v=1743774349",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0154.webp?v=1798509897",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/new_products_24.png?v=1754390461"
    ],
    "description": "Flame Sensor is a fire detection sensor module used to detect flames",
    "specs": "Material ID: IOT-SEN-00016\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 62,
    "name": "MPU6050",
    "category": "Sensors",
    "price": "₹199",
    "mrp": "₹249",
    "badge": "",
    "stock": 20,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/MPU-6050_IMU_Module.webp?v=1797334381",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/MPU-6050_IMU_Module.webp?v=1797334381",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/GY-87_HW-290_10-DOF_Sensor_Module_MPU6050_Gyro_Accelerometer_HMC5883L_Compass_and_BMP180_Barometer.png?v=1795179424",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/149_e94fffc3-04c8-4f1e-9f39-86265d955a9a.png?v=1792563058",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Seeed_Studio_XIAO_ESP32-S3_Development_Board_Supports_Wi-Fi_Bluetooth_5.0.png?v=1758520634"
    ],
    "description": "MPU6050 Sensor Module is a motion tracking sensor module that combines a 3-axis accelerometer",
    "specs": "Material ID: IOT-SEN-00017\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 63,
    "name": "ADS1115",
    "category": "Sensors",
    "price": "₹129",
    "mrp": "₹161",
    "badge": "",
    "stock": 3,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/16BitI2C4ChannelADS1115Module.png?v=1743775236",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/16BitI2C4ChannelADS1115Module.png?v=1743775236",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/ADS1115_4-Channel_16bit_ADC_Breakout_Board_with_PGA_I2C_-7Semi.png?v=1748501047"
    ],
    "description": "ADS1115 ADC Module is a high-precision analog-to-digital converter module used to convert analog sensor signals into digital data",
    "specs": "Material ID: IOT-SEN-00018\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 64,
    "name": "TTP223 Touch Screen",
    "category": "Sensors",
    "price": "₹19",
    "mrp": "₹24",
    "badge": "",
    "stock": 10,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/223.jpg?v=1743775356",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/223.jpg?v=1743775356",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/31of3qh_jel.jpg?v=1743775529",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_0a333c14-90a8-4f52-923a-dfcd13054cda.png?v=1743773627",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/90_3a3ff8ba-8d29-40c1-b206-e0a81a1f12a2.png?v=1743775359"
    ],
    "description": "TTP223 Touch Sensor Module is a capacitive touch sensor module",
    "specs": "Material ID: IOT-SEN-00019\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 65,
    "name": "IR Sensor",
    "category": "Sensors",
    "price": "₹29",
    "mrp": "₹36",
    "badge": "",
    "stock": 10,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0154.webp?v=1798509897",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0154.webp?v=1798509897",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/tcrt5000-dual-channel-line-tracking-sensor-module-400x400.jpg?v=1743774802",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/SMDArduinoUNO_IRProximitySensor.png?v=1743775004",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/22_c239ae21-c20e-44fc-8e11-7dac46e7abc9.png?v=1743775735"
    ],
    "description": "IR Sensor Module is an infrared sensor module used to detect obstacles",
    "specs": "Material ID: IOT-SEN-00020\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 66,
    "name": "Female Header",
    "category": "Accessories",
    "price": "₹20",
    "mrp": "₹25",
    "badge": "",
    "stock": 100,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/40x1FemaleBergStrip.png?v=1743775782",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/40x1FemaleBergStrip.png?v=1743775782",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/40x2FemaleBergStrip.png?v=1743775784",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Products_76_2f8fb293-175a-4807-a4e5-0d3dfa8f39eb.png?v=1752209763",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_80e958fe-9b58-4217-939a-1262876cc4ef.jpg?v=1743775681"
    ],
    "description": "Female Header Connector is an electronic connector component",
    "specs": "Material ID: IOT-ACC-00002\nCategory: Accessories\nUnit: pcs"
  },
  {
    "id": 67,
    "name": "MQ135",
    "category": "Sensors",
    "price": "₹119",
    "mrp": "₹149",
    "badge": "",
    "stock": 30,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0067.webp?v=1798112602",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0067.webp?v=1798112602",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/mq-6-bb__25821.1561069989.jpg?v=1743775541",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/4_e750216c-5b8d-4af3-94a3-d9ba794e1122.png?v=1743774475",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/5a_c45abffd-1fbc-4483-aa00-b2f2f81e244d.png?v=1743773499"
    ],
    "description": "MQ-135 Gas Sensor is an air quality sensor module",
    "specs": "Material ID: IOT-SEN-00021\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 68,
    "name": "Male to Female Header",
    "category": "Accessories",
    "price": "₹63",
    "mrp": "₹79",
    "badge": "",
    "stock": 20,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_80e958fe-9b58-4217-939a-1262876cc4ef.jpg?v=1743775681",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_80e958fe-9b58-4217-939a-1262876cc4ef.jpg?v=1743775681",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/40x1FemaleBergStrip.png?v=1743775782",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/3_Male_to_Female_Jumper_Wires_20cm_20pcs.png?v=1758691490",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFCB1401.webp?v=1798114264"
    ],
    "description": "Male to Female Header Connector is an electronic connector cable",
    "specs": "Material ID: IOT-ACC-00003\nCategory: Accessories\nUnit: pcs"
  },
  {
    "id": 69,
    "name": "Programming Cable for ESP32",
    "category": "Accessories",
    "price": "₹202",
    "mrp": "₹253",
    "badge": "",
    "stock": 50,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFCW0030.webp?v=1798539883",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFCW0030.webp?v=1798539883",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFCW0031.webp?v=1798526344",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_0980944c-d9ae-4ae6-951c-f0177619a9a2.jpg?v=1743775712",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_80e958fe-9b58-4217-939a-1262876cc4ef.jpg?v=1743775681"
    ],
    "description": "ESP32 Programming Cable is a USB programming cable used to upload code",
    "specs": "Material ID: IOT-ACC-00004\nCategory: Accessories\nUnit: pcs"
  },
  {
    "id": 70,
    "name": "Wire Stripper",
    "category": "Tools",
    "price": "₹60",
    "mrp": "₹75",
    "badge": "",
    "stock": 15,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/3_4221a4c9-cf3a-4412-991d-e557567f3e0e.png?v=1743773592",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/3_4221a4c9-cf3a-4412-991d-e557567f3e0e.png?v=1743773592",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/MultitecMT-02DXStripper-Robocraze_3.png?v=1743773878",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_48ff3bd5-2d4b-48bb-a0f8-91453389bdaa.png?v=1743773873",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Eastman_E-2024_5_130mm_Wire_Stripper_Cutter.png?v=1780654510"
    ],
    "description": "Wire Stripper is a hand tool used to remove insulation",
    "specs": "Material ID: IOT-TOO-00001\nCategory: Tools\nUnit: pcs"
  },
  {
    "id": 71,
    "name": "DHT11 Sensor",
    "category": "Sensors",
    "price": "₹59",
    "mrp": "₹74",
    "badge": "",
    "stock": 70,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0029.webp?v=1798520763",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0029.webp?v=1798520763",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/DHT11_Humidity_Temperature_Sensor_Module.png?v=1780048917",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/dht-11.jpg?v=1743775105",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/87_9d425c7c-de6d-4734-b534-7f0c695d10c2.png?v=1790853155"
    ],
    "description": "DHT11 Sensor is a digital sensor module used to measure temperature and humidity",
    "specs": "Material ID: EWS-SE-004\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 72,
    "name": "Lithium Ion Battery",
    "category": "Power",
    "price": "₹157",
    "mrp": "₹196",
    "badge": "",
    "stock": 60,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/3.7V_2500mAh_18650_Li-ion_Battery.png?v=1793700955",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/3.7V_2500mAh_18650_Li-ion_Battery.png?v=1793700955",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/2_18650_Lithium-Ion_battery.png?v=1743774199",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/802.11bgnwirelessLAN_Bluetooth4.1_BLE_._75.png?v=1743773507",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/3.7V1000mAh.png?v=1759842169"
    ],
    "description": "Lithium-Ion Battery is a rechargeable battery",
    "specs": "Material ID: IOT-POW-00002\nCategory: Power\nUnit: pcs"
  },
  {
    "id": 73,
    "name": "ESP C3",
    "category": "Microcontrollers",
    "price": "₹315",
    "mrp": "₹394",
    "badge": "",
    "stock": 10,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/128_8db92269-5ded-4450-ac9f-c0cf25a536b3.png?v=1766557913",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/128_8db92269-5ded-4450-ac9f-c0cf25a536b3.png?v=1766557913",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/224.png?v=1743774893",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/10_ea07aaf6-86a9-41dd-9a92-304e95415102.png?v=1743772975",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_9dc4aeb9-81d7-48c8-bc8c-963a8e66f9ca.png?v=1752210615"
    ],
    "description": "ESP32-C3 Development Board is a low-power microcontroller development board with built-in Wi-Fi and Bluetooth",
    "specs": "Material ID: IOT-MCU-00001\nCategory: Microcontrollers\nUnit: pcs"
  },
  {
    "id": 74,
    "name": "Lithium Ion Battery 3.7V",
    "category": "Power",
    "price": "₹239",
    "mrp": "₹299",
    "badge": "",
    "stock": 5,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/2_18650_Lithium-Ion_battery.png?v=1743774199",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/2_18650_Lithium-Ion_battery.png?v=1743774199",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFPS0455.webp?v=1798530737",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/3.7V1000mAh.png?v=1759842169",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/3.7V_2500mAh_18650_Li-ion_Battery.png?v=1793700955"
    ],
    "description": "3.7V Lithium-Ion Battery is a rechargeable 3.7V battery used to provide portable power",
    "specs": "Material ID: IOT-POW-00003\nCategory: Power\nUnit: pcs"
  },
  {
    "id": 75,
    "name": "Gear Motor",
    "category": "Actuators",
    "price": "₹389",
    "mrp": "₹486",
    "badge": "",
    "stock": 4,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_100_RPM_BO_motor.jpg?v=1757420098",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_100_RPM_BO_motor.jpg?v=1757420098",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/300_RPM_Geared_Motor.png?v=1794982438",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/500_RPM_DC_Gear_Motor_high-speed_motor_for_automation_robotics.png?v=1793603468",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/Capture_71048ac0-f1ff-4180-ba9c-ad7cf8e66968.png?v=1743774092"
    ],
    "description": "Gear Motor is an electric motor combined with a gearbox to provide controlled speed",
    "specs": "Material ID: IOT-ACT-00004\nCategory: Actuators\nUnit: pcs"
  },
  {
    "id": 76,
    "name": "Raspberry Pi Pico",
    "category": "Microcontrollers",
    "price": "₹422",
    "mrp": "₹528",
    "badge": "",
    "stock": 3,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_736d7266-0579-4c87-9a42-42429f5180e5.png?v=1743769418",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_736d7266-0579-4c87-9a42-42429f5180e5.png?v=1743769418",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/327.png?v=1743773496",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_0b7e20ea-cb20-402c-bd19-2174f8385d13.png?v=1743772805",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Cytron_Maker_Pi_Pico_Base_Development_Board_for_Rsapberry_Pi_without_Pico_1.png?v=1748327219"
    ],
    "description": "Raspberry Pi Pico is a compact microcontroller development board designed for embedded systems",
    "specs": "Material ID: IOT-MCU-00002\nCategory: Microcontrollers\nUnit: pcs"
  },
  {
    "id": 77,
    "name": "BLDC Motor",
    "category": "Actuators",
    "price": "₹415",
    "mrp": "₹519",
    "badge": "",
    "stock": 4,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_1d2462f3-916b-4aed-b333-2a81ce71d232.jpg?v=1743775553",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_1d2462f3-916b-4aed-b333-2a81ce71d232.jpg?v=1743775553",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/2_53fca6af-b9c5-48eb-aa30-82798377fa4d.jpg?v=1743775390",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1045PropellerSet.png?v=1743775493",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/2_52e27418-3432-4698-8d35-d13114319ddf.png?v=1743773129"
    ],
    "description": "BLDC Motor is a brushless DC motor",
    "specs": "Material ID: IOT-ACT-00005\nCategory: Actuators\nUnit: pcs"
  },
  {
    "id": 78,
    "name": "ESC",
    "category": "Actuators",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 4,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_1bd64a49-4d23-4f61-b563-c919e1af3179.png?v=1743775552",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_1bd64a49-4d23-4f61-b563-c919e1af3179.png?v=1743775552",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/BLS-MAX_BLHeli-S_40A_ESC_with_XT60.png?v=1780048778",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/simonkwithoutconnector.png?v=1743774070",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/ReadyToSky_40A_2-4S_Brushless_ESC_Speed_Controller_for_RC_Drones.png?v=1793354051"
    ],
    "description": "Electronic Speed Controller (ESC) is a motor control module",
    "specs": "Material ID: IOT-ACT-00006\nCategory: Actuators\nUnit: pcs"
  },
  {
    "id": 79,
    "name": "Solder Flux",
    "category": "Tools",
    "price": "₹98",
    "mrp": "₹123",
    "badge": "",
    "stock": 2,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Untitleddesign_12_66cbff8e-aff5-4e64-9214-1ff488cf6ee5.jpg?v=1743775804",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Untitleddesign_12_66cbff8e-aff5-4e64-9214-1ff488cf6ee5.jpg?v=1743775804",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/951_Soldering_Flux_Pen.png?v=1784281814",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/NOEL_SOLDER_WIRE_60_40_-50GM_PACK.png?v=1747127849",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Solder_Wire_45gm_cbb26621-3ea7-4f9f-9b25-908cca28f620.png?v=1752210925"
    ],
    "description": "Solder Flux is a chemical compound used during soldering to clean metal surfaces",
    "specs": "Material ID: IOT-TOO-00002\nCategory: Tools\nUnit: pcs"
  },
  {
    "id": 80,
    "name": "Laser Module",
    "category": "Sensors",
    "price": "₹29",
    "mrp": "₹36",
    "badge": "",
    "stock": 12,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/laser-diode-module-5mw-650nm-india-500x500.jpg?v=1743775608",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/laser-diode-module-5mw-650nm-india-500x500.jpg?v=1743775608",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/sku099871f1.jpg?v=1743775752",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/446_59080971-24ba-4818-9c26-347dac14ac15.png?v=1787828537",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Laser_Receiver_Module.png?v=1794894470"
    ],
    "description": "Laser Module is an electronic module that emits a focused laser beam for sensing",
    "specs": "Material ID: IOT-SEN-00023\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 81,
    "name": "Buzzer",
    "category": "Sensors",
    "price": "₹17",
    "mrp": "₹21",
    "badge": "",
    "stock": 35,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/9vbuzzer.jpg?v=1744008524",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/9vbuzzer.jpg?v=1744008524",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/33_f0623be0-a39c-4d28-bddc-cd836cd49b5e.png?v=1743773168",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/download_89.jpg?v=1743775547",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_871d6a26-cd02-40d5-a05f-c07f2ccba3c0.jpg?v=1743773762"
    ],
    "description": "Buzzer is an electronic sound-producing device used to generate alerts",
    "specs": "Material ID: EWS-SE-003\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 82,
    "name": "LoRA Module",
    "category": "Sensors",
    "price": "₹549",
    "mrp": "₹686",
    "badge": "",
    "stock": 9,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/SX1278_LoRa_Module.png?v=1743773678",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/SX1278_LoRa_Module.png?v=1743773678",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/5_0dc0b7e1-bd66-4a3e-88b1-9f5cb7b5646a.png?v=1743773118",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/RFM96W_MHz_Wireless_LoRa_Module.png?v=1788181151",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/SmartElex_E22-400T33S_UART_433Mhz_LoRa_Module.png?v=1766995014"
    ],
    "description": "LoRa Module is a wireless communication module used for long-range, low-power data transmission",
    "specs": "Material ID: IOT-SEN-00025\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 83,
    "name": "Resistor Box Set",
    "category": "Accessories",
    "price": "₹629",
    "mrp": "₹786",
    "badge": "",
    "stock": 1,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/10k_ressitor_10.jpg?v=1743774521",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/10k_ressitor_10.jpg?v=1743774521",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFCB1203.webp?v=1798460833",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_9c907714-0a39-4b07-ab1f-9c4a75738828.png?v=1743772751",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/100k-ohm-resistor-0-25-watt-component7-800x80010.jpg?v=1743774509"
    ],
    "description": "Resistor Box Set is an electronic component kit containing multiple resistor values used for circuit design",
    "specs": "Material ID: IOT-ACC-00005\nCategory: Accessories\nUnit: pcs"
  },
  {
    "id": 84,
    "name": "Soldering Bit",
    "category": "Tools",
    "price": "₹120",
    "mrp": "₹150",
    "badge": "",
    "stock": 2,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/900M-T-4C_Soldering_bit.png?v=1775042188",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/900M-T-4C_Soldering_bit.png?v=1775042188",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/900M-T-2C_Soldering_bit.png?v=1775040760",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/900M-T-0.8D_Soldering_Bit.png?v=1775108767",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/900M-T-I_Soldering_bit.png?v=1775044422"
    ],
    "description": "Soldering Bit is a replaceable metal tip used in a soldering iron for transferring heat to solder electronic components",
    "specs": "Material ID: IOT-TOO-00003\nCategory: Tools\nUnit: pcs"
  },
  {
    "id": 85,
    "name": "ESP32",
    "category": "Microcontrollers",
    "price": "₹399",
    "mrp": "₹499",
    "badge": "",
    "stock": 39,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/224.png?v=1743774893",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/224.png?v=1743774893",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/128_8db92269-5ded-4450-ac9f-c0cf25a536b3.png?v=1766557913",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/58_fba610bb-7399-45a9-b731-f9c1824c2ff2.png?v=1743773199",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_ESP32_CP2104_Wireless_Development_Board_D1_LOLIN32_6d3b0f71-8dcb-484c-9191-bfa4a2704545.png?v=1752209264"
    ],
    "description": "ESP32 Development Board is a powerful microcontroller development board with built-in Wi-Fi and Bluetooth",
    "specs": "Material ID: IOT-MCU-00003\nCategory: Microcontrollers\nUnit: pcs"
  },
  {
    "id": 86,
    "name": "Raspberry pi Cover",
    "category": "Accessories",
    "price": "₹419",
    "mrp": "₹524",
    "badge": "",
    "stock": 3,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Raspberry_Pi_Metal_Aluminium_Case_with_Double_Fans_for_Raspberry_Pi_4B_Black_56295506-8bef-4117-8e72-9b44da6ce4aa.webp?v=1752210423",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Raspberry_Pi_Metal_Aluminium_Case_with_Double_Fans_for_Raspberry_Pi_4B_Black_56295506-8bef-4117-8e72-9b44da6ce4aa.webp?v=1752210423",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Waveshare_Aluminum_Cooling_Case_for_Pi_4_with_Fan.png?v=1747209697",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Raspberry_Pi_4_Case_Red_White_Chinese.png?v=1771919312",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Metal_case_with_double_fan_for_raspberry_PI_4.png?v=1769510300"
    ],
    "description": "Protects the raspberry pi from dust & damage",
    "specs": "Material ID: IOT-ACC-00006\nCategory: Accessories\nUnit: pcs"
  },
  {
    "id": 87,
    "name": "Esp32-S3",
    "category": "Microcontrollers",
    "price": "₹849",
    "mrp": "₹1,061",
    "badge": "",
    "stock": 2,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/SmartElex_ESP32-S3_WiFi_BLE_Development_Kit.png?v=1772524091",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/SmartElex_ESP32-S3_WiFi_BLE_Development_Kit.png?v=1772524091",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/163_c9d73197-f954-4a53-a4b7-d8853fc14483.png?v=1767785805",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Waveshare_ESP32-S3_SIM7670G_4G_Development_Board_LTE_Cat-1_WiFi_Bluetooth_GNSS.png?v=1787643191",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Seeed_Studio_XIAO_ESP32-S3_Development_Board_Supports_Wi-Fi_Bluetooth_5.0.png?v=1758520634"
    ],
    "description": "A wifi and bluetooth-enabled microcontroller for iot application",
    "specs": "Material ID: IOT-MCU-00004\nCategory: Microcontrollers\nUnit: pcs"
  },
  {
    "id": 88,
    "name": "Raspberry pi zero",
    "category": "Microcontrollers",
    "price": "₹2,029",
    "mrp": "₹2,536",
    "badge": "",
    "stock": 1,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/pi-zero-case-1.jpg?v=1743775126",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/pi-zero-case-1.jpg?v=1743775126",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFC00058.webp?v=1798112038",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/48_35789652-f328-4681-8e51-57985e0e7c67.png?v=1749455824",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/327.png?v=1743773496"
    ],
    "description": "A compact,low-cost single-board computer for embedded and iot projects",
    "specs": "Material ID: IOT-MCU-00005\nCategory: Microcontrollers\nUnit: pcs"
  },
  {
    "id": 89,
    "name": "Lidar Camera + pi1",
    "category": "Sensors",
    "price": "₹17,578",
    "mrp": "₹21,973",
    "badge": "",
    "stock": 1,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/4_1.jpg?v=1743775599",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/4_1.jpg?v=1743775599",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_VL53LDK_Time-of-Flight_ToF_LIDAR_Laser_Distance_Sensor.png?v=1779434563",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Laser_Receiver_Module.png?v=1794894470",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/24.png?v=1743775477"
    ],
    "description": "A laser-based sensor for 3D distance measurement and mapping.",
    "specs": "Material ID: IOT-SEN-00026\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 90,
    "name": "Raspberry pi pico",
    "category": "Microcontrollers",
    "price": "₹422",
    "mrp": "₹528",
    "badge": "",
    "stock": 1,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_736d7266-0579-4c87-9a42-42429f5180e5.png?v=1743769418",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_736d7266-0579-4c87-9a42-42429f5180e5.png?v=1743769418",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/327.png?v=1743773496",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_0b7e20ea-cb20-402c-bd19-2174f8385d13.png?v=1743772805",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Cytron_Maker_Pi_Pico_Base_Development_Board_for_Rsapberry_Pi_without_Pico_1.png?v=1748327219"
    ],
    "description": "A low-cost microcontroller board designed for embedded systems and IoT applications.",
    "specs": "Material ID: IOT-MCU-00006\nCategory: Microcontrollers\nUnit: pcs"
  },
  {
    "id": 91,
    "name": "Raspberry pi adapter",
    "category": "Power",
    "price": "₹2,799",
    "mrp": "₹3,499",
    "badge": "",
    "stock": 1,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Official_Raspberry_Pi_45W_USB-C_Power_Adapter.png?v=1761651112",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Official_Raspberry_Pi_45W_USB-C_Power_Adapter.png?v=1761651112",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/erd.jpg?v=1743775388",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/ch.jpg?v=1743775330",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Raspberry_Pi_5_27W_USB-C_Power_Supply_White_Colour.png?v=1796382785"
    ],
    "description": "A power supply unit that provides stable voltage and current to operate a Raspberry Pi.",
    "specs": "Material ID: IOT-POW-00004\nCategory: Power\nUnit: pcs"
  },
  {
    "id": 92,
    "name": "Accident detection Module",
    "category": "IoT Kits",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 1,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0068.webp?v=1798110656",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0068.webp?v=1798110656",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0154.webp?v=1798509897",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/12_8558d21a-84da-4aa1-8eeb-e7756c6bc6c7.jpg?v=1743774349",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/IR_Sensors_Array_for_Line_Follower_robocraze.png?v=1743774387"
    ],
    "description": "A sensor-based system that detects vehicle collisions and triggers alerts automatically.",
    "specs": "Material ID: IOT-PRO-00001\nCategory: IoT Kits\nUnit: pcs"
  },
  {
    "id": 93,
    "name": "SD Card reader",
    "category": "IoT Kits",
    "price": "₹39",
    "mrp": "₹49",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/sandisk-sdsdhc-32gb-class-10-memory-card-1.jpg?v=1743774753",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/sandisk-sdsdhc-32gb-class-10-memory-card-1.jpg?v=1743774753",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_31982c31-1cbc-4ecd-a9f5-9787a24e16ac.png?v=1752210593",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/LCD_Display_Controller.jpg?v=1743775387",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/B-Type_RFID_Reader_Module_for_Android_Smartphones.png?v=1791280073"
    ],
    "description": "A device used to read and transfer data from an SD memory card.",
    "specs": "Material ID: IOT-PRO-00002\nCategory: IoT Kits\nUnit: pcs"
  },
  {
    "id": 94,
    "name": "Esp32",
    "category": "IoT Kits",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 15,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/224.png?v=1743774893",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/224.png?v=1743774893",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/128_8db92269-5ded-4450-ac9f-c0cf25a536b3.png?v=1766557913",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/58_fba610bb-7399-45a9-b731-f9c1824c2ff2.png?v=1743773199",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_ESP32_CP2104_Wireless_Development_Board_D1_LOLIN32_6d3b0f71-8dcb-484c-9191-bfa4a2704545.png?v=1752209264"
    ],
    "description": "IoT Kit ESP-32 PCB",
    "specs": "Material ID: IOT-KIT-00004\nCategory: IoT Kits\nUnit: pcs"
  },
  {
    "id": 95,
    "name": "Mega kit",
    "category": "IoT Kits",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 9,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Arduino_MEGA_2560_CH340_Board.png?v=1746436827",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Arduino_MEGA_2560_CH340_Board.png?v=1746436827",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/i005-a026-2.jpg?v=1743774591",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/new_products_24.png?v=1754390461",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/mega-wifi-r3-atmega2560nodemcu-esp8266-32mb-memory-usb-ttl-ch340g-compatible-for-arduino-mega-5.jpg?v=1743774622"
    ],
    "description": "Arduino Mega kit",
    "specs": "Material ID: IOT-KIT-00005\nCategory: IoT Kits\nUnit: pcs"
  },
  {
    "id": 96,
    "name": "Pi kit",
    "category": "IoT Kits",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 4,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/new_products_24.png?v=1754390461",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/new_products_24.png?v=1754390461",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/28_326da5dc-9226-4a5e-b601-7957a7bc81bb.png?v=1743774731",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/mxqbtx6ponrqjbm5ib3e_3db819b4-e110-4054-9a69-bc7e5c722522.webp?v=1752210515",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFMC0106.webp?v=1798462967"
    ],
    "description": "Raspberry pi kit",
    "specs": "Material ID: IOT-KIT-00006\nCategory: IoT Kits\nUnit: pcs"
  },
  {
    "id": 97,
    "name": "Glue gun",
    "category": "Tools",
    "price": "₹479",
    "mrp": "₹599",
    "badge": "",
    "stock": 1,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Listing_correction_1400_37.png?v=1777442129",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Listing_correction_1400_37.png?v=1777442129",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Listing_correction_1400_38.png?v=1777442492",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_Robocraze_TIFTO0035.webp?v=1798544457",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_acdd9aea-ed92-4936-9996-a40cf72af61c.png?v=1743773510"
    ],
    "description": "A handheld tool that melts and dispenses hot adhesive for quick bonding.",
    "specs": "Material ID: IOT-TOO-00004\nCategory: Tools\nUnit: pcs"
  },
  {
    "id": 98,
    "name": "Ph Sensor Module",
    "category": "Sensors",
    "price": "₹3,149",
    "mrp": "₹3,936",
    "badge": "",
    "stock": 1,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0084.webp?v=1798459388",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0084.webp?v=1798459388",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/htb1m4jeael2gk0jszfmq6a7ixxas.jpg_q50.jpg?v=1743774608",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0068.webp?v=1798110656",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/LM393_LDR_Sensor_d9a18258-c10d-4630-8061-7cdb5d78b4e1.png?v=1752209109"
    ],
    "description": "A device used to measure the acidity or alkalinity of a liquid.",
    "specs": "Material ID: EWS-SE-010\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 99,
    "name": "GPS Antenna",
    "category": "Sensors",
    "price": "₹256",
    "mrp": "₹320",
    "badge": "",
    "stock": 11,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/ezgif.com-gif-maker_-_2021-03-19t205256.559.jpg?v=1743774428",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/ezgif.com-gif-maker_-_2021-03-19t205256.559.jpg?v=1743774428",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/478.webp?v=1798446004",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/9_4ca06813-e249-4d2b-b42e-289e9548c18c.png?v=1743773070",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/Apm2.6MWCGPSCompassAntennaFoldingFixedMountBracketHolder-Robocraze.png?v=1743775267"
    ],
    "description": "A device that receives satellite signals for accurate location and navigation tracking.",
    "specs": "Material ID: IOT-SEN-00028\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 100,
    "name": "Brown Veroboard",
    "category": "PCB",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 46,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/31.png?v=1743775633",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/31.png?v=1743775633",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/10x-diy-prototype-paper-pcb-universal-experiment-matrix-circuit-board-5x7cm-cfeg-11651.jpg?v=1743775629",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/VeroBoard_2X3_d4f0a6af-c177-4b49-b168-fa290a971c5b.png?v=1743773944",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_e143a641-8ef7-4465-976f-963414eaa91b.png?v=1743775630"
    ],
    "description": "A perforated prototyping board used for assembling and testing electronic circuits.",
    "specs": "Material ID: IOT-PCB-00001\nCategory: PCB\nUnit: pcs"
  },
  {
    "id": 101,
    "name": "Bread Board",
    "category": "PCB",
    "price": "₹69",
    "mrp": "₹86",
    "badge": "",
    "stock": 22,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/wfx_4_7efb13c8-115e-4da1-b53b-fefb04c38e6a.jpg?v=1743775641",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/wfx_4_7efb13c8-115e-4da1-b53b-fefb04c38e6a.jpg?v=1743775641",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/Solderless_Breadboard.jpg?v=1743773947",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/GL12_840_Points_Breadboard.png?v=1743775778",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/new-140pcs-u-shape-solderless-breadboard-jumper-cable-wire-kit-box-for-arduino-shield.jpg_640x640_941ec991-80ed-40f4-ac31-e405b1baa6f1.jpg?v=1743775542"
    ],
    "description": "A perforated prototyping board used for assembling and testing electronic circuits.",
    "specs": "Material ID: IOT-PCB-00002\nCategory: PCB\nUnit: pcs"
  },
  {
    "id": 102,
    "name": "Esp32 Cable",
    "category": "Accessories",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFCW0030.webp?v=1798539883",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFCW0030.webp?v=1798539883",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFCW0031.webp?v=1798526344",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/224.png?v=1743774893",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_0980944c-d9ae-4ae6-951c-f0177619a9a2.jpg?v=1743775712"
    ],
    "description": "A USB cable used for powering and programming an ESP32 development board.",
    "specs": "Material ID: IOT-ACC-00007\nCategory: Accessories\nUnit: pcs"
  },
  {
    "id": 103,
    "name": "12V Adapter",
    "category": "Power",
    "price": "₹2,314",
    "mrp": "₹2,893",
    "badge": "",
    "stock": 5,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/298.png?v=1743773597",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/298.png?v=1743773597",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFPS0046.webp?v=1798450057",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/6_11b1e901-b073-4bb8-b702-5e5738f11a3b.png?v=1743774290",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/215_97e36289-c29c-4bf8-b882-99834a4a0122.png?v=1756804419"
    ],
    "description": "Converts AC power to regulated 12V DC power.",
    "specs": "Material ID: IOT-POW-00005\nCategory: Power\nUnit: pcs"
  },
  {
    "id": 104,
    "name": "Raspberry pi5",
    "category": "Microcontrollers",
    "price": "₹20,049",
    "mrp": "₹25,061",
    "badge": "",
    "stock": 2,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Raspberry_Pi_5_Model_8GB_RAM_1.webp?v=1743773193",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Raspberry_Pi_5_Model_8GB_RAM_1.webp?v=1743773193",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Raspberry_Pi_5_4GB.png?v=1743773195",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Untitleddesign_9_63d071cd-195a-472a-998a-28884fbd966b.png?v=1743773180",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/28_a493cf0e-e94f-45f3-b0b1-50ca96d80f6d.png?v=1743773190"
    ],
    "description": "A powerful single-board computer for IoT and AI applications.",
    "specs": "Material ID: IOT-MCU-00007\nCategory: Microcontrollers\nUnit: pcs"
  },
  {
    "id": 105,
    "name": "Drone",
    "category": "IoT Kits",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/5f122ad4b6036dcd8869810c427780c02dcb2648_original.jpg?v=1743774340",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/5f122ad4b6036dcd8869810c427780c02dcb2648_original.jpg?v=1743774340",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/PRODUCT_9_5f8a2742-3b80-4b96-a3d7-860df36dfd88.png?v=1752209868",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/LiteWing_ESP32-S3_Programmable_Ready_to_Fly_Drone_Development_Board_with_Battery.png?v=1770707976",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_10303a3c-cf7c-42e1-98f6-4be3f45f45a1.png?v=1753102983"
    ],
    "description": "Drone project use for development & learning",
    "specs": "Material ID: IOT-PRO-00003\nCategory: IoT Kits\nUnit: pcs"
  },
  {
    "id": 106,
    "name": "OBD Converter",
    "category": "Accessories",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/7_a1ae9967-6067-4a7e-9020-138db7fc0c0b.png?v=1743775508",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/7_a1ae9967-6067-4a7e-9020-138db7fc0c0b.png?v=1743775508",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/download_42__1.jpg?v=1670581514",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/12A_300W_DC-DC_Buck_Converter.png?v=1791802575",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/161.jpg?v=1743775175"
    ],
    "description": "Interface for reading vehicle diagnostic data.",
    "specs": "Material ID: IOT-ACC-00008\nCategory: Accessories\nUnit: pcs"
  },
  {
    "id": 107,
    "name": "FPGA Board",
    "category": "Microcontrollers",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/10x-diy-prototype-paper-pcb-universal-experiment-matrix-circuit-board-5x7cm-cfeg-11651.jpg?v=1743775629",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/10x-diy-prototype-paper-pcb-universal-experiment-matrix-circuit-board-5x7cm-cfeg-11651.jpg?v=1743775629",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/2_84ed7cd4-d018-4d75-816d-fc622dca3985.png?v=1743773502",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/VeroBoard_2X3_d4f0a6af-c177-4b49-b168-fa290a971c5b.png?v=1743773944",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/Arduino_Nano_R3.png?v=1743775745"
    ],
    "description": "Reconfigurable hardware development platform.",
    "specs": "Material ID: IOT-MCU-00008\nCategory: Microcontrollers\nUnit: pcs"
  },
  {
    "id": 108,
    "name": "Soldring iron",
    "category": "Tools",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Noel_12V_DC_Micro_Soldering_Iron_Pen.png?v=1745828339",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Noel_12V_DC_Micro_Soldering_Iron_Pen.png?v=1745828339",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/6_NOEL_SOLDERING_IRON_copper_25W.png?v=1760688643",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_Soldering_Wire_100g_0.8mm_9de93326-f242-4f46-a6dd-a7595197e679.png?v=1752209230",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Noel_High_Power_Soldering_Iron_125W_4e1d84f0-da23-448a-9f7c-ea52401bc0ec.png?v=1752208203"
    ],
    "description": "Tool for joining electronic components.",
    "specs": "Material ID: IOT-TOO-00005\nCategory: Tools\nUnit: pcs"
  },
  {
    "id": 109,
    "name": "Lipo Battery(3.7V)",
    "category": "Power",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFPS0104.webp?v=1798116746",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFPS0104.webp?v=1798116746",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFPS0455.webp?v=1798530737",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/17_016c28b5-c710-4a25-9ab2-f49312ea0b79.png?v=1743774368",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Neurofly_3S_11.1V_4200mAh_35C_Rechargeable_LiPo_Battery_for_RC_Models.png?v=1794988763"
    ],
    "description": "Rechargeable 3.7V power source.",
    "specs": "Material ID: IOT-POW-00006\nCategory: Power\nUnit: pcs"
  },
  {
    "id": 110,
    "name": "Lipo Battery(14.8V)",
    "category": "Power",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFPS0104.webp?v=1798116746",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFPS0104.webp?v=1798116746",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFPS0455.webp?v=1798530737",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/17_016c28b5-c710-4a25-9ab2-f49312ea0b79.png?v=1743774368",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Neurofly_3S_11.1V_4200mAh_35C_Rechargeable_LiPo_Battery_for_RC_Models.png?v=1794988763"
    ],
    "description": "Rechargeable 14.8V power source.",
    "specs": "Material ID: IOT-POW-00007\nCategory: Power\nUnit: pcs"
  },
  {
    "id": 111,
    "name": "Lipo Battery(7.4V)",
    "category": "Power",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFPS0104.webp?v=1798116746",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFPS0104.webp?v=1798116746",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFPS0455.webp?v=1798530737",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/17_016c28b5-c710-4a25-9ab2-f49312ea0b79.png?v=1743774368",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Neurofly_3S_11.1V_4200mAh_35C_Rechargeable_LiPo_Battery_for_RC_Models.png?v=1794988763"
    ],
    "description": "Rechargeable 7.4V power source.",
    "specs": "Material ID: IOT-POW-00008\nCategory: Power\nUnit: pcs"
  },
  {
    "id": 112,
    "name": "Slicon Wire",
    "category": "Accessories",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_87cc3fa0-d670-44f0-ac77-426128b2cb92.png?v=1743774728",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_87cc3fa0-d670-44f0-ac77-426128b2cb92.png?v=1743774728",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_0980944c-d9ae-4ae6-951c-f0177619a9a2.jpg?v=1743775712",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/Jumper_Wire_Set.png?v=1743775611",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/15cm_Pre-Crimped_Cables_10_Colors_with_SH1.0_Connectors.png?v=1792133613"
    ],
    "description": "Flexible wire for electrical connections.",
    "specs": "Material ID: IOT-ACC-00009\nCategory: Accessories\nUnit: pcs"
  },
  {
    "id": 113,
    "name": "Inverter(12V)",
    "category": "Devices",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/7pin_b8281798-2f4c-4fa0-b591-7de454f24c46.jpg?v=1743774257",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/7pin_b8281798-2f4c-4fa0-b591-7de454f24c46.jpg?v=1743774257",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/7pin_dbd13d39-6dd6-46bb-9691-d03b6f6ee451.jpg?v=1743774272",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/7pin_dcf599ce-b5ae-439f-a3d7-5911db2c6b60.jpg?v=1743774231",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/7_a1ae9967-6067-4a7e-9020-138db7fc0c0b.png?v=1743775508"
    ],
    "description": "Converts DC power to AC power.",
    "specs": "Material ID: IOT-DEV-00009\nCategory: Devices\nUnit: pcs"
  },
  {
    "id": 114,
    "name": "Wire Bundle",
    "category": "Accessories",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_87cc3fa0-d670-44f0-ac77-426128b2cb92.png?v=1743774728",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_87cc3fa0-d670-44f0-ac77-426128b2cb92.png?v=1743774728",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_0980944c-d9ae-4ae6-951c-f0177619a9a2.jpg?v=1743775712",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_80e958fe-9b58-4217-939a-1262876cc4ef.jpg?v=1743775681",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/Jumper_Wire_Set.png?v=1743775611"
    ],
    "description": "Collection of wires for connections.",
    "specs": "Material ID: IOT-ACC-00010\nCategory: Accessories\nUnit: pcs"
  },
  {
    "id": 115,
    "name": "BLDC Motor",
    "category": "Actuators",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_1d2462f3-916b-4aed-b333-2a81ce71d232.jpg?v=1743775553",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_1d2462f3-916b-4aed-b333-2a81ce71d232.jpg?v=1743775553",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/2_53fca6af-b9c5-48eb-aa30-82798377fa4d.jpg?v=1743775390",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1045PropellerSet.png?v=1743775493",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/2_52e27418-3432-4698-8d35-d13114319ddf.png?v=1743773129"
    ],
    "description": "High-efficiency brushless DC motor.",
    "specs": "Material ID: IOT-ACT-00007\nCategory: Actuators\nUnit: pcs"
  },
  {
    "id": 116,
    "name": "STM32",
    "category": "Microcontrollers",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/ST-Link_V2_Debugger_Programmer_USB.png?v=1790662164",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/ST-Link_V2_Debugger_Programmer_USB.png?v=1790662164",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/175.jpg?v=1743775198",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/GD32F103C8T6_Minimum_System_Board_Microcomputer_STM32_ARM_Core_Board_bb8927db-02e0-4fe2-83c9-e24ff9616a7f.png?v=1752209069",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/ST-LINK_V2_V2.1_USB-C_Programmer_and_Debugger_8836621b-616a-414f-afdd-f9f306a6a79f.webp?v=1752208250"
    ],
    "description": "ARM-based microcontroller for embedded systems.",
    "specs": "Material ID: IOT-MCU-00009\nCategory: Microcontrollers\nUnit: pcs"
  },
  {
    "id": 117,
    "name": "Antenna",
    "category": "Accessories",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/Untitleddesign_13.png?v=1743774702",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/Untitleddesign_13.png?v=1743774702",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/433MHz_Antenna_with_uFL_connector.png?v=1743773563",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/824_960_MHz_1710_1980_MHz_GSM_Sticker_Antenna.png?v=1753188167",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/6dBi_WiFi_SMA_Antenna_with_Cable.png?v=1743775167"
    ],
    "description": "Device for transmitting and receiving signals.",
    "specs": "Material ID: IOT-ACC-00011\nCategory: Accessories\nUnit: pcs"
  },
  {
    "id": 118,
    "name": "Lora Speed Studio",
    "category": "Sensors",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/SX1278_LoRa_Module.png?v=1743773678",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/SX1278_LoRa_Module.png?v=1743773678",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/Arduino_Nano_R3.png?v=1743775745",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_b54e612a-eb3e-4118-8172-cbbeec0dd1fd.png?v=1743772971",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/5_0dc0b7e1-bd66-4a3e-88b1-9f5cb7b5646a.png?v=1743773118"
    ],
    "description": "Tool for LoRa device configuration.",
    "specs": "Material ID: IOT-SEN-00029\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 119,
    "name": "ESC 4 in 1",
    "category": "Sensors",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_1bd64a49-4d23-4f61-b563-c919e1af3179.png?v=1743775552",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_1bd64a49-4d23-4f61-b563-c919e1af3179.png?v=1743775552",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/ReadyToSky_40A_2-4S_Brushless_ESC_Speed_Controller_for_RC_Drones.png?v=1793354051",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/BLS-MAX_BLHeli-S_40A_ESC_with_XT60.png?v=1780048778",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/ReadyToSky_80A_2-6S_Brushless_ESC_Speed_Controller_for_RC_Drones.png?v=1793352776"
    ],
    "description": "Four-channel motor speed controller.",
    "specs": "Material ID: IOT-SEN-00030\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 120,
    "name": "DF robot Pressure Sensor",
    "category": "Sensors",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_4773d609-57a4-4820-b1d2-f4e46beb2b7b.png?v=1747050846",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_4773d609-57a4-4820-b1d2-f4e46beb2b7b.png?v=1747050846",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/robu-1-6.jpg?v=1743775089",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_b8f100d3-12dc-47b7-bae4-9ab1771ffbf8.png?v=1747139307",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0154.webp?v=1798509897"
    ],
    "description": "Sensor for pressure measurement.",
    "specs": "Material ID: IOT-SEN-00031\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 121,
    "name": "Extension Code",
    "category": "Power",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/30_cm_Servo_Extensions_Male_to_Female_wire_for_RC_Projects.png?v=1779357945",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/30_cm_Servo_Extensions_Male_to_Female_wire_for_RC_Projects.png?v=1779357945",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_Servo_Extension_Cable_60cm_Female_to_Female_-Robocraze.png?v=1779277614",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFCW0056.webp?v=1798546978",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Mini_PCI_U._FL_to_SMA_Female_Pigtail_Cable_10cm_IPX_to_SMA_Extension.png?v=1775462676"
    ],
    "description": "Cable for extending power or signals.",
    "specs": "Material ID: IOT-POW-00009\nCategory: Power\nUnit: pcs"
  },
  {
    "id": 122,
    "name": "MultiColour Wire",
    "category": "Accessories",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_0980944c-d9ae-4ae6-951c-f0177619a9a2.jpg?v=1743775712",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_0980944c-d9ae-4ae6-951c-f0177619a9a2.jpg?v=1743775712",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/16_AWG_Electrical_Hookup_Wire_Set_5_Colours_1m_Each.png?v=1795777854",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_87cc3fa0-d670-44f0-ac77-426128b2cb92.png?v=1743774728",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/Jumper_Wire_Set.png?v=1743775611"
    ],
    "description": "Colored wires for circuit connections.",
    "specs": "Material ID: IOT-ACC-00012\nCategory: Accessories\nUnit: pcs"
  },
  {
    "id": 123,
    "name": "Nex Robotics Development Board",
    "category": "Microcontrollers",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/224.png?v=1743774893",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/224.png?v=1743774893",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/Arduino_Nano_R3.png?v=1743775745",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/128_8db92269-5ded-4450-ac9f-c0cf25a536b3.png?v=1766557913",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/175.jpg?v=1743775198"
    ],
    "description": "Robotics prototyping board.",
    "specs": "Material ID: IOT-MCU-00010\nCategory: Microcontrollers\nUnit: pcs"
  },
  {
    "id": 124,
    "name": "8051 Development Board",
    "category": "Microcontrollers",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/SmartElex_Aryabhatta_8051_Microcontroller.png?v=1762488568",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/SmartElex_Aryabhatta_8051_Microcontroller.png?v=1762488568",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/SmartElex_AT89S52_Microcontroller_Development_Board_40-Pin_DIP_MCU_with_L298P_Motor_Driver.png?v=1762839471",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/175.jpg?v=1743775198",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/224.png?v=1743774893"
    ],
    "description": "Platform for 8051 microcontroller development.",
    "specs": "Material ID: IOT-MCU-00011\nCategory: Microcontrollers\nUnit: pcs"
  },
  {
    "id": 125,
    "name": "Vernier Calliper Set",
    "category": "Tools",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Gripx_Digital_Vernier_Caliper_Electronic_Measuring_Tool.png?v=1779453312",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Gripx_Digital_Vernier_Caliper_Electronic_Measuring_Tool.png?v=1779453312"
    ],
    "description": "Precision measurement tool.",
    "specs": "Material ID: IOT-TOO-00006\nCategory: Tools\nUnit: pcs"
  },
  {
    "id": 126,
    "name": "Wix heat Sleeve",
    "category": "Accessories",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/32_ffbc8065-1745-437e-8aac-1971daea3dc0.png?v=1743773098",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/32_ffbc8065-1745-437e-8aac-1971daea3dc0.png?v=1743773098",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/2_36faf9c8-cd54-4c15-8f94-59d6b234a94c.png?v=1743773719",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/0320370_l.jpg?v=1743775791",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Waveshare_Aluminum_Heatsink_for_Raspberry_Pi_Compute_Module_4.png?v=1787661513"
    ],
    "description": "Protective insulation for wires.",
    "specs": "Material ID: IOT-ACC-00013\nCategory: Accessories\nUnit: pcs"
  },
  {
    "id": 127,
    "name": "Solder Wire",
    "category": "Accessories",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Solder_Wire_45gm_cbb26621-3ea7-4f9f-9b25-908cca28f620.png?v=1752210925",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Solder_Wire_45gm_cbb26621-3ea7-4f9f-9b25-908cca28f620.png?v=1752210925",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFTO0011.webp?v=1798542397",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_Soldering_Wire_100g_0.8mm_9de93326-f242-4f46-a6dd-a7595197e679.png?v=1752209230",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/NOEL_SOLDER_WIRE_60_40_-50GM_PACK.png?v=1747127849"
    ],
    "description": "Wire used for soldering connections.",
    "specs": "Material ID: IOT-ACC-00014\nCategory: Accessories\nUnit: pcs"
  },
  {
    "id": 128,
    "name": "JLCPCB Drone RX PCB",
    "category": "PCB",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_e143a641-8ef7-4465-976f-963414eaa91b.png?v=1743775630",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_e143a641-8ef7-4465-976f-963414eaa91b.png?v=1743775630",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/10x-diy-prototype-paper-pcb-universal-experiment-matrix-circuit-board-5x7cm-cfeg-11651.jpg?v=1743775629",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/VeroBoard_2X3_d4f0a6af-c177-4b49-b168-fa290a971c5b.png?v=1743773944",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/5f122ad4b6036dcd8869810c427780c02dcb2648_original.jpg?v=1743774340"
    ],
    "description": "Drone receiver circuit board.",
    "specs": "Material ID: IOT-PCB-00004\nCategory: PCB\nUnit: pcs"
  },
  {
    "id": 129,
    "name": "JLCPCB Drone TX PCB",
    "category": "PCB",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_e143a641-8ef7-4465-976f-963414eaa91b.png?v=1743775630",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_e143a641-8ef7-4465-976f-963414eaa91b.png?v=1743775630",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/10x-diy-prototype-paper-pcb-universal-experiment-matrix-circuit-board-5x7cm-cfeg-11651.jpg?v=1743775629",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/5f122ad4b6036dcd8869810c427780c02dcb2648_original.jpg?v=1743774340",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/LiteWing_ESP32-S3_Programmable_Ready_to_Fly_Drone_Development_Board_with_Battery.png?v=1770707976"
    ],
    "description": "Drone transmitter circuit board.",
    "specs": "Material ID: IOT-PCB-00005\nCategory: PCB\nUnit: pcs"
  },
  {
    "id": 130,
    "name": "JLCPCB Grove Module PCB",
    "category": "PCB",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_e143a641-8ef7-4465-976f-963414eaa91b.png?v=1743775630",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_e143a641-8ef7-4465-976f-963414eaa91b.png?v=1743775630",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/10x-diy-prototype-paper-pcb-universal-experiment-matrix-circuit-board-5x7cm-cfeg-11651.jpg?v=1743775629",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/VeroBoard_2X3_d4f0a6af-c177-4b49-b168-fa290a971c5b.png?v=1743773944",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/97_e30d20ed-ed21-4e9f-96a7-24b5cb7b0886.png?v=1743774586"
    ],
    "description": "PCB for Grove sensor modules.",
    "specs": "Material ID: IOT-PCB-00006\nCategory: PCB\nUnit: pcs"
  },
  {
    "id": 131,
    "name": "Drone Propeller",
    "category": "Accessories",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_a165aad3-4dfe-4070-818e-d67ffbd26ed0.png?v=1752210829",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_a165aad3-4dfe-4070-818e-d67ffbd26ed0.png?v=1752210829",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_2b650944-ebdb-451f-81cc-d9991b5cce79.png?v=1743769442",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/22_aba1d4cf-3ee0-4384-a795-1b9f049f3b85.png?v=1743773088",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Pro-Range_8045_8x4.5_ABS_Black_Drone_Propellers_1_CW_1_CCW_Pair.png?v=1793346065"
    ],
    "description": "Rotating blade for drone thrust.",
    "specs": "Material ID: IOT-ACC-00015\nCategory: Accessories\nUnit: pcs"
  },
  {
    "id": 132,
    "name": "Landing Stand",
    "category": "Accessories",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/ABS_Plastic_4-Leg_Landing_Gear_for_Q450_and_S500_Made_in_India.png?v=1793081859",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/ABS_Plastic_4-Leg_Landing_Gear_for_Q450_and_S500_Made_in_India.png?v=1793081859",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/F450_F550_Quadcopter_High_Landing_Gear_Durable_ABS_Plastic_with_200mm_Ground_Clearance.png?v=1743774121",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/31eawdgxdyl.jpg?v=1743775223",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/S500_Original_Carbon_Fiber_Quadcopter_Frame_with_Multi-Rotor_PCB_and_High_Landing_Gear_for_FPV_RS4815.png?v=1759215394"
    ],
    "description": "Support structure for drone landing.",
    "specs": "Material ID: IOT-ACC-00016\nCategory: Accessories\nUnit: pcs"
  },
  {
    "id": 133,
    "name": "Arduino Cable",
    "category": "Accessories",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/h9095a26ae06a46deba367dc2f89dc423s_1024x1024_8c31596a-5f70-4e24-9bb0-f16e46ddcd27.jpg?v=1743774810",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/h9095a26ae06a46deba367dc2f89dc423s_1024x1024_8c31596a-5f70-4e24-9bb0-f16e46ddcd27.jpg?v=1743774810",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/6-491x368.jpg?v=1743774809",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFCW0031.webp?v=1798526344",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFCW0030.webp?v=1798539883"
    ],
    "description": "Cable for Arduino programming and power.",
    "specs": "Material ID: IOT-ACC-00017\nCategory: Accessories\nUnit: pcs"
  },
  {
    "id": 134,
    "name": "Electrostatic Band",
    "category": "Tools",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/wr.jpg?v=1743775667",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/wr.jpg?v=1743775667",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/220_F_25V_Electrolytic_Capacitor_Pack_of_5_ba8fb8c8-ebc5-4380-867e-1bcb06576730.png?v=1752209786",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Gripx_6_Piece_Anti-Static_Non-Magnetic_Tweezer_Set_6_Inch.png?v=1779702362",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/5_3599b917-90d1-45e6-8920-95e69f5d0cfa.png?v=1744280806"
    ],
    "description": "Anti-static wrist strap for protection.",
    "specs": "Material ID: IOT-TOO-00007\nCategory: Tools\nUnit: pcs"
  },
  {
    "id": 135,
    "name": "Defective Raspberry pi5",
    "category": "Microcontrollers",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Raspberry_Pi_5_4GB.png?v=1743773195",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Raspberry_Pi_5_4GB.png?v=1743773195",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Raspberry_Pi_5_Model_8GB_RAM_1.webp?v=1743773193",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/28_a493cf0e-e94f-45f3-b0b1-50ca96d80f6d.png?v=1743773190",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Untitleddesign_9_63d071cd-195a-472a-998a-28884fbd966b.png?v=1743773180"
    ],
    "description": "Faulty single-board computer.",
    "specs": "Material ID: IOT-MCU-00012\nCategory: Microcontrollers\nUnit: pcs"
  },
  {
    "id": 136,
    "name": "5v Adapter",
    "category": "Power",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/5v-1a-dc-power-adapter-800x800.jpg?v=1743773286",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/5v-1a-dc-power-adapter-800x800.jpg?v=1743773286",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/NOVEL_5V_2A_Single_Jack_Adapter.png?v=1756805920",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/erd_1ansad_1024x1024_2x_d6600adb-95a4-4742-96d5-23b32b831d06.jpg?v=1743774343",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFPS0011.webp?v=1798107643"
    ],
    "description": "Provides regulated 5V DC power.",
    "specs": "Material ID: IOT-POW-00010\nCategory: Power\nUnit: pcs"
  },
  {
    "id": 137,
    "name": "Ph Sensor Module",
    "category": "Sensors",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0084.webp?v=1798459388",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0084.webp?v=1798459388",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/htb1m4jeael2gk0jszfmq6a7ixxas.jpg_q50.jpg?v=1743774608",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0068.webp?v=1798110656",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/LM393_LDR_Sensor_d9a18258-c10d-4630-8061-7cdb5d78b4e1.png?v=1752209109"
    ],
    "description": "Measures acidity or alkalinity.",
    "specs": "Material ID: IOT-SEN-00032\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 138,
    "name": "BOD Sensor",
    "category": "Sensors",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0154.webp?v=1798509897",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0154.webp?v=1798509897",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/flex.jpg?v=1743775753",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0171.webp?v=1798538159",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_Robocraze_TIFSS0055.webp?v=1798527937"
    ],
    "description": "Measures biological oxygen demand.",
    "specs": "Material ID: IOT-SEN-00033\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 139,
    "name": "IR Sensor",
    "category": "Sensors",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0154.webp?v=1798509897",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0154.webp?v=1798509897",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/tcrt5000-dual-channel-line-tracking-sensor-module-400x400.jpg?v=1743774802",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/SMDArduinoUNO_IRProximitySensor.png?v=1743775004",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/22_c239ae21-c20e-44fc-8e11-7dac46e7abc9.png?v=1743775735"
    ],
    "description": "Detects infrared signals or objects.",
    "specs": "Material ID: IOT-SEN-00034\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 140,
    "name": "IMU9250 Sensor",
    "category": "Sensors",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/mpu_1.jpg?v=1743775160",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/mpu_1.jpg?v=1743775160",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0154.webp?v=1798509897",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0259.webp?v=1798522992",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_Robocraze_TIFSS0055.webp?v=1798527937"
    ],
    "description": "9-axis motion tracking sensor.",
    "specs": "Material ID: IOT-SEN-00035\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 141,
    "name": "ECG Sensor",
    "category": "Sensors",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/66.png?v=1743774983",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/66.png?v=1743774983",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_40dd5f82-4f86-4251-98e5-e16f65a6c4ce.png?v=1752210582",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/new_products_24.png?v=1754390461",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0154.webp?v=1798509897"
    ],
    "description": "Measures heart electrical activity.",
    "specs": "Material ID: EWS-SE-007\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 142,
    "name": "Stepper Motor Driver",
    "category": "Actuators",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/124.jpg?v=1743775285",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/124.jpg?v=1743775285",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/39_ef7c0b10-bba4-4d17-8400-ebb27798031e.jpg?v=1743775421",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/Untitleddesign_11.jpg?v=1673599922",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/21_d43bbff1-a7db-4e1b-8e8f-b8ce645f80ee.png?v=1743773411"
    ],
    "description": "Controls stepper motor operation.",
    "specs": "Material ID: IOT-ACT-00008\nCategory: Actuators\nUnit: pcs"
  },
  {
    "id": 143,
    "name": "Ultrasonic Sensor",
    "category": "Sensors",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0171.webp?v=1798538159",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0171.webp?v=1798538159",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Waterproof_Ultrasonic_Sensor.png?v=1774252761",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/Ultrasonicsensor.png?v=1743773582",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/hc-sr04-ultrasonic-sensor-mounting-bracket-500x500.jpg?v=1743775013"
    ],
    "description": "Measures distance using sound waves.",
    "specs": "Material ID: EWS-SE-002\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 144,
    "name": "MQ2 Sensor",
    "category": "Sensors",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0068.webp?v=1798110656",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0068.webp?v=1798110656",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/mq2-sensor_1.jpg?v=1743775101",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0067.webp?v=1798112602",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/Pulse_38.png?v=1743775093"
    ],
    "description": "Detects smoke and combustible gases.",
    "specs": "Material ID: IOT-SEN-00038\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 145,
    "name": "Industrial Animometer",
    "category": "Sensors",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/DHT21.png?v=1743774386",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/DHT21.png?v=1743774386",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/29.png?v=1743775343",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/HX711_Load_Cell_Amplifier_Module_24-Bit_ADC.webp?v=1745229725",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0154.webp?v=1798509897"
    ],
    "description": "Measures wind speed.",
    "specs": "Material ID: IOT-SEN-00039\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 146,
    "name": "LAN",
    "category": "Sensors",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/ENC28J60_Ethernet_LAN_Module.png?v=1743772901",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/ENC28J60_Ethernet_LAN_Module.png?v=1743772901",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_9585b691-3e91-4951-928d-6827aa561e8a.png?v=1752210047",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_43a632f2-acf7-4509-af9c-8a624634865a.png?v=1743772754",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/31pqimiqjyl.jpg?v=1743775675"
    ],
    "description": "Cable for network communication.",
    "specs": "Material ID: IOT-SEN-00040\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 147,
    "name": "MQ7 Sensor",
    "category": "Sensors",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/102_adabc2ab-2023-4f74-889b-f53cbc000aeb.png?v=1752210600",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/102_adabc2ab-2023-4f74-889b-f53cbc000aeb.png?v=1752210600",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0068.webp?v=1798110656",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/98_327ebe31-60a3-401a-bd51-bbfccf8e6a89.png?v=1752210968",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/Untitleddesign_7.jpg?v=1743775540"
    ],
    "description": "Detects carbon monoxide gas.",
    "specs": "Material ID: EWS-SE-020\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 148,
    "name": "Relay",
    "category": "Actuators",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_Channel_5V_Active_Low_Relay_Board.png?v=1793603652",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_Channel_5V_Active_Low_Relay_Board.png?v=1793603652",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/48_28a4e98b-ffea-4a41-95c1-f9efce3ba29b.png?v=1743775516",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/16_d4e8e889-15da-465d-a60b-586c039815b3.png?v=1746523655",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/4_Channel_12V_Relay_Board.png?v=1757661615"
    ],
    "description": "Electrically controlled switch.",
    "specs": "Material ID: EWS-SE-016\nCategory: Actuators\nUnit: pcs"
  },
  {
    "id": 149,
    "name": "Buzzer",
    "category": "Actuators",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/9vbuzzer.jpg?v=1744008524",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/9vbuzzer.jpg?v=1744008524",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/33_f0623be0-a39c-4d28-bddc-cd836cd49b5e.png?v=1743773168",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/download_89.jpg?v=1743775547",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_871d6a26-cd02-40d5-a05f-c07f2ccba3c0.jpg?v=1743773762"
    ],
    "description": "Audio alert device.",
    "specs": "Material ID: IOT-ACT-00010\nCategory: Actuators\nUnit: pcs"
  },
  {
    "id": 150,
    "name": "TDS Sensor",
    "category": "Sensors",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/7Semi_TMP119_Digital_Temperature_Sensor_Mini_Module_High_Accuracy_0.08_C_I2C.png?v=1790245468",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/7Semi_TMP119_Digital_Temperature_Sensor_Mini_Module_High_Accuracy_0.08_C_I2C.png?v=1790245468",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/htb1m4jeael2gk0jszfmq6a7ixxas.jpg_q50.jpg?v=1743774608",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_Robocraze_TIFSS0055.webp?v=1798527937",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0154.webp?v=1798509897"
    ],
    "description": "Measures dissolved solids in water.",
    "specs": "Material ID: IOT-SEN-00042\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 151,
    "name": "Wire Stripper",
    "category": "Tools",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/3_4221a4c9-cf3a-4412-991d-e557567f3e0e.png?v=1743773592",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/3_4221a4c9-cf3a-4412-991d-e557567f3e0e.png?v=1743773592",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/MultitecMT-02DXStripper-Robocraze_3.png?v=1743773878",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_48ff3bd5-2d4b-48bb-a0f8-91453389bdaa.png?v=1743773873",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Eastman_E-2024_5_130mm_Wire_Stripper_Cutter.png?v=1780654510"
    ],
    "description": "Tool for removing wire insulation.",
    "specs": "Material ID: IOT-TOO-00008\nCategory: Tools\nUnit: pcs"
  },
  {
    "id": 152,
    "name": "Plair",
    "category": "Tools",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/eSun_1.75mm_PLA-Basic_3D_Printing_Filament_1kg_orange_Color.png?v=1755588091",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/eSun_1.75mm_PLA-Basic_3D_Printing_Filament_1kg_orange_Color.png?v=1755588091",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/eSun_1.75mm_PLA-Basic_Grey_Color_3D_Printing_Filament_1kg.png?v=1755760921",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/31.png?v=1743775633",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1.75MM_HS_PLA_3d_Printer_Filament_1_KG_-_Orange_Colour_81c438b1-2689-4a9d-bfbe-23bea2a40862.webp?v=1752208332"
    ],
    "description": "Tool for gripping and cutting wires.",
    "specs": "Material ID: IOT-TOO-00009\nCategory: Tools\nUnit: pcs"
  },
  {
    "id": 153,
    "name": "Screwdriver Set",
    "category": "Tools",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/4_32_in_1_Screwdriver_Set.png?v=1757661235",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/4_32_in_1_Screwdriver_Set.png?v=1757661235",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/NOVEL_Professional_24_in_1_Screwdriver_Tool_Kit_with_Magnetic_Rod.png?v=1757596650",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/2_252e49f8-f435-46f2-99b6-2bf27dad041a.png?v=1743773561",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Omega_O-01_Screwdriver_Set.png?v=1792393863"
    ],
    "description": "Tools for fastening screws.",
    "specs": "Material ID: IOT-TOO-00010\nCategory: Tools\nUnit: pcs"
  },
  {
    "id": 154,
    "name": "Soldring Stand",
    "category": "Tools",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/49_186d9002-cd6a-4fd8-9668-1515ab56ece2.png?v=1766470692",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/49_186d9002-cd6a-4fd8-9668-1515ab56ece2.png?v=1766470692",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Noel_Soldering_Iron_Stand_0a93cd37-6d5f-4636-a795-17362316cf26.png?v=1752208177",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Noel_Soldering_Iron_Stand_Super_Deluxe.png?v=1745842351",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFTO0011.webp?v=1798542397"
    ],
    "description": "Holder for soldering iron.",
    "specs": "Material ID: IOT-TOO-00011\nCategory: Tools\nUnit: pcs"
  },
  {
    "id": 155,
    "name": "Glue Stick",
    "category": "Tools",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_acdd9aea-ed92-4936-9996-a40cf72af61c.png?v=1743773510",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_acdd9aea-ed92-4936-9996-a40cf72af61c.png?v=1743773510",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_5c0b2a08-63b8-4b93-a213-c8d23db883d0.png?v=1743773509",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_Robocraze_TIFTO0035.webp?v=1798544457",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/2_0d09abea-d1a7-48c5-a8d7-c56623747682.png?v=1743773511"
    ],
    "description": "Adhesive stick for glue gun.",
    "specs": "Material ID: IOT-TOO-00012\nCategory: Tools\nUnit: pcs"
  },
  {
    "id": 156,
    "name": "Wire Cutter",
    "category": "Tools",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/3_4221a4c9-cf3a-4412-991d-e557567f3e0e.png?v=1743773592",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/3_4221a4c9-cf3a-4412-991d-e557567f3e0e.png?v=1743773592",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_48ff3bd5-2d4b-48bb-a0f8-91453389bdaa.png?v=1743773873",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/MultitecMT-111-SSCutter-Robocraze_2.png?v=1743773874",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Eastman_E-2024_5_130mm_Wire_Stripper_Cutter.png?v=1780654510"
    ],
    "description": "Tool for cutting wires.",
    "specs": "Material ID: IOT-TOO-00013\nCategory: Tools\nUnit: pcs"
  },
  {
    "id": 157,
    "name": "Weight Meter",
    "category": "Tools",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/29.png?v=1743775343",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/29.png?v=1743775343",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/YZC-131_1Kg_Weighing_Load_Cell_Sensor.png?v=1787133191",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_f1b14fe3-3905-4217-b2a7-2311fb62a2b5.jpg?v=1743774792",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/8_a2ed8850-73a9-4699-a406-12a8938f8ce3.png?v=1743775606"
    ],
    "description": "Device for measuring weight.",
    "specs": "Material ID: IOT-TOO-00014\nCategory: Tools\nUnit: pcs"
  },
  {
    "id": 158,
    "name": "GPS Antenna",
    "category": "Accessories",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/ezgif.com-gif-maker_-_2021-03-19t205256.559.jpg?v=1743774428",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/ezgif.com-gif-maker_-_2021-03-19t205256.559.jpg?v=1743774428",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/478.webp?v=1798446004",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/9_4ca06813-e249-4d2b-b42e-289e9548c18c.png?v=1743773070",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/Apm2.6MWCGPSCompassAntennaFoldingFixedMountBracketHolder-Robocraze.png?v=1743775267"
    ],
    "description": "Antenna for GPS signal reception.",
    "specs": "Material ID: IOT-ACC-00018\nCategory: Accessories\nUnit: pcs"
  },
  {
    "id": 159,
    "name": "Desolder Wire",
    "category": "Tools",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Solder_Wire_45gm_cbb26621-3ea7-4f9f-9b25-908cca28f620.png?v=1752210925",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Solder_Wire_45gm_cbb26621-3ea7-4f9f-9b25-908cca28f620.png?v=1752210925",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_Soldering_Wire_100g_0.8mm_9de93326-f242-4f46-a6dd-a7595197e679.png?v=1752209230",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFTO0011.webp?v=1798542397",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/TIFC00063_6.png?v=1743773210"
    ],
    "description": "Removes excess solder from circuits.",
    "specs": "Material ID: IOT-TOO-00015\nCategory: Tools\nUnit: pcs"
  },
  {
    "id": 160,
    "name": "Raspberry pi AD-DA Extension Board",
    "category": "Accessories",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/415_76ce23a3-f840-400d-abff-afdba36920d3.png?v=1791453350",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/415_76ce23a3-f840-400d-abff-afdba36920d3.png?v=1791453350",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/mxqbtx6ponrqjbm5ib3e_3db819b4-e110-4054-9a69-bc7e5c722522.webp?v=1752210515",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/67_1544854e-f2f3-44db-bc9a-b6dd26c4c7c9.png?v=1790848345",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Waveshare_2-Channel_CAN_FD_HAT_Raspberry_Pi_Expansion_Board.png?v=1747036517"
    ],
    "description": "Analog input/output expansion board.",
    "specs": "Material ID: IOT-ACC-00019\nCategory: Accessories\nUnit: pcs"
  },
  {
    "id": 161,
    "name": "Raspberry pi3 Camera",
    "category": "Accessories",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_4c1bd9a8-b500-4164-8cda-3971b74105d1.png?v=1743773532",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_4c1bd9a8-b500-4164-8cda-3971b74105d1.png?v=1743773532",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/4_1.jpg?v=1743775599",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/4_2b36e4b8-ee20-4b50-bc8e-9bf67d75a0e6.png?v=1743773531",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/5_ea815e4e-9ee5-42a1-9a7c-0a04316788ef.png?v=1743773531"
    ],
    "description": "Camera module for Raspberry Pi.",
    "specs": "Material ID: IOT-ACC-00020\nCategory: Accessories\nUnit: pcs"
  },
  {
    "id": 162,
    "name": "IP67 Box",
    "category": "Accessories",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/2005_Empty_Plastic_Carry_Case_for_Electronics_Components_and_Tools_-_Robocraze.png?v=1783322477",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/2005_Empty_Plastic_Carry_Case_for_Electronics_Components_and_Tools_-_Robocraze.png?v=1783322477",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/107_73782bf3-81f7-464f-ad98-11f4cfe8dc0a.png?v=1743773621",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/2305_Empty_Plastic_Carry_Case_for_Electronics_Components_and_Tools_-_Robocraze.png?v=1783322722",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Waterproof_Ultrasonic_Sensor.png?v=1774252761"
    ],
    "description": "Waterproof and dustproof enclosure.",
    "specs": "Material ID: IOT-ACC-00021\nCategory: Accessories\nUnit: pcs"
  },
  {
    "id": 163,
    "name": "Male Header",
    "category": "Accessories",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/40x1FemaleBergStrip.png?v=1743775782",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/40x1FemaleBergStrip.png?v=1743775782",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/3_15761855-3923-46bb-b4d2-a2e4964ca745.png?v=1743773965",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_80e958fe-9b58-4217-939a-1262876cc4ef.jpg?v=1743775681",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_0980944c-d9ae-4ae6-951c-f0177619a9a2.jpg?v=1743775712"
    ],
    "description": "Pin connector for PCBs.",
    "specs": "Material ID: IOT-ACC-00022\nCategory: Accessories\nUnit: pcs"
  },
  {
    "id": 164,
    "name": "Female Header",
    "category": "Accessories",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/40x1FemaleBergStrip.png?v=1743775782",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/40x1FemaleBergStrip.png?v=1743775782",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/40x2FemaleBergStrip.png?v=1743775784",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Products_76_2f8fb293-175a-4807-a4e5-0d3dfa8f39eb.png?v=1752209763",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_80e958fe-9b58-4217-939a-1262876cc4ef.jpg?v=1743775681"
    ],
    "description": "Socket connector for PCBs.",
    "specs": "Material ID: IOT-ACC-00023\nCategory: Accessories\nUnit: pcs"
  },
  {
    "id": 165,
    "name": "Arduino Uno",
    "category": "Microcontrollers",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_5e1706e1-7da4-457e-acd1-df00e8cb89ce.png?v=1752210871",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_5e1706e1-7da4-457e-acd1-df00e8cb89ce.png?v=1752210871",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFC00096.webp?v=1798438472",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/kit_1.jpg?v=1743775465",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFC00013.webp?v=1798548103"
    ],
    "description": "Popular microcontroller development board.",
    "specs": "Material ID: IOT-MCU-00013\nCategory: Microcontrollers\nUnit: pcs"
  },
  {
    "id": 166,
    "name": "4 Channel Relay",
    "category": "Actuators",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/4_Channel_12V_Relay_Board.png?v=1757661615",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/4_Channel_12V_Relay_Board.png?v=1757661615",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/12v_4-channel_Relay_Module_with_Optocoupler.png?v=1775113655",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_Channel_5V_Active_Low_Relay_Board.png?v=1793603652",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/12v-4-channel-relay-module-1-800x800.jpg?v=1743775304"
    ],
    "description": "Four-channel switching module.",
    "specs": "Material ID: IOT-ACT-00011\nCategory: Actuators\nUnit: pcs"
  },
  {
    "id": 167,
    "name": "Servo Motor",
    "category": "Actuators",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/SG90_Micro_Servo_Motor.webp?v=1797337409",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/SG90_Micro_Servo_Motor.webp?v=1797337409",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/TIFMC0071_Robocraze.webp?v=1798109199",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/TowerPro_MG996R_Servo_Motor_180_Degree_with_Metal_Gear.webp?v=1797404811",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/51sxesmk9pl.jpg?v=1743774732"
    ],
    "description": "Motor with precise position control.",
    "specs": "Material ID: IOT-ACT-00012\nCategory: Actuators\nUnit: pcs"
  },
  {
    "id": 168,
    "name": "DC Pump",
    "category": "Actuators",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFMC0092.webp?v=1798532271",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFMC0092.webp?v=1798532271",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/108.jpg?v=1743774836",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/R365_DC_PUMP_199854a1-3509-4ed7-9797-7b0026422ec2.png?v=1752210470",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/6V_Mini_Dosing_Pump.png?v=1760080827"
    ],
    "description": "Pump powered by DC voltage.",
    "specs": "Material ID: IOT-ACT-00013\nCategory: Actuators\nUnit: pcs"
  },
  {
    "id": 169,
    "name": "DC Motor",
    "category": "Actuators",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/2_c82f2596-6a5c-495d-bf56-d9da990b461c.png?v=1743773113",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/2_c82f2596-6a5c-495d-bf56-d9da990b461c.png?v=1743773113",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_100_RPM_BO_motor.jpg?v=1757420098",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/100RPM_12V_DC_Motor.png?v=1794982259",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/59_3cb44431-8856-4f14-b302-c9729d982334.jpg?v=1743774831"
    ],
    "description": "Electric motor powered by DC supply.",
    "specs": "Material ID: IOT-ACT-00014\nCategory: Actuators\nUnit: pcs"
  },
  {
    "id": 170,
    "name": "bo gear motor",
    "category": "Actuators",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_100_RPM_BO_motor.jpg?v=1757420098",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_100_RPM_BO_motor.jpg?v=1757420098",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_01107ab9-571c-4fc3-9c25-58705abfd57b.jpg?v=1743775340",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_dce14478-a14c-4b6c-91cc-a2d6b9d8cf72.jpg?v=1743774833",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/Untitleddesign_1.jpg?v=1743775846"
    ],
    "description": "DC motor with gearbox.",
    "specs": "Material ID: IOT-ACT-00015\nCategory: Actuators\nUnit: pcs"
  },
  {
    "id": 171,
    "name": "Stepper Motor",
    "category": "Actuators",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/13_8cb60404-02da-4451-91b1-7f310b1510c8.jpg?v=1743774053",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/13_8cb60404-02da-4451-91b1-7f310b1510c8.jpg?v=1743774053",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/Untitleddesign_11.jpg?v=1673599922",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_454c7fc0-06ee-4b9b-8d32-9719c436d810.png?v=1743774939",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/26_e690193d-2b9a-47f6-bf05-7c774a78482d.jpg?v=1743774877"
    ],
    "description": "Motor with precise step movement.",
    "specs": "Material ID: EWS-SE-009\nCategory: Actuators\nUnit: pcs"
  },
  {
    "id": 172,
    "name": "ZMPT Voltage Sensor",
    "category": "Sensors",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/zm.jpg?v=1743775178",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/zm.jpg?v=1743775178",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/voltage_sensor_module.jpg?v=1743775511",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/INA219_I2C_Voltage_Current_Power_Monitor_Sensor_Breakout_Board_-7Semi.png?v=1748503295",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/100.jpg?v=1743775321"
    ],
    "description": "AC voltage measurement sensor.",
    "specs": "Material ID: IOT-SEN-00043\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 173,
    "name": "Current Sensor",
    "category": "Sensors",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/111111.jpg?v=1743775081",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/111111.jpg?v=1743775081",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/INA260_Voltage_Current_Power_Sensor_Breakout.webp?v=1745386044",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/INA219_I2C_Voltage_Current_Power_Monitor_Sensor_Breakout_Board_-7Semi.png?v=1748503295",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/7Semi_INA219_Triple-Channel_DC_Current_Monitoring_Sensor_Breakout.png?v=1764160439"
    ],
    "description": "Measures electrical current.",
    "specs": "Material ID: IOT-SEN-00044\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 174,
    "name": "Flame Sensor",
    "category": "Sensors",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/7_8eebde1e-4f58-4802-8f5e-9c3c40629044.png?v=1743775512",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/7_8eebde1e-4f58-4802-8f5e-9c3c40629044.png?v=1743775512",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/12_8558d21a-84da-4aa1-8eeb-e7756c6bc6c7.jpg?v=1743774349",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0154.webp?v=1798509897",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/new_products_24.png?v=1754390461"
    ],
    "description": "Detects fire or flames.",
    "specs": "Material ID: IOT-SEN-00045\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 175,
    "name": "IR Sensor",
    "category": "Sensors",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0154.webp?v=1798509897",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0154.webp?v=1798509897",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/tcrt5000-dual-channel-line-tracking-sensor-module-400x400.jpg?v=1743774802",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/SMDArduinoUNO_IRProximitySensor.png?v=1743775004",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/22_c239ae21-c20e-44fc-8e11-7dac46e7abc9.png?v=1743775735"
    ],
    "description": "Detects objects using infrared light.",
    "specs": "Material ID: IOT-SEN-00046\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 176,
    "name": "LM2596 Module",
    "category": "Sensors",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/7_a1ae9967-6067-4a7e-9020-138db7fc0c0b.png?v=1743775508",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/7_a1ae9967-6067-4a7e-9020-138db7fc0c0b.png?v=1743775508",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/26_c90d4da7-4210-4c4a-8eab-71e265fe6c8d.png?v=1743773128",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/dc_3.jpg?v=1743775270",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/MP1584_Mini_LM2596_Step-Down.png?v=1793602757"
    ],
    "description": "Adjustable DC voltage regulator.",
    "specs": "Material ID: IOT-SEN-00047\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 177,
    "name": "ESP32",
    "category": "Microcontrollers",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/224.png?v=1743774893",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/224.png?v=1743774893",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/128_8db92269-5ded-4450-ac9f-c0cf25a536b3.png?v=1766557913",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/58_fba610bb-7399-45a9-b731-f9c1824c2ff2.png?v=1743773199",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_ESP32_CP2104_Wireless_Development_Board_D1_LOLIN32_6d3b0f71-8dcb-484c-9191-bfa4a2704545.png?v=1752209264"
    ],
    "description": "Wi-Fi and Bluetooth microcontroller.",
    "specs": "Material ID: IOT-MCU-00014\nCategory: Microcontrollers\nUnit: pcs"
  },
  {
    "id": 178,
    "name": "MPU6050",
    "category": "Sensors",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/MPU-6050_IMU_Module.webp?v=1797334381",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/MPU-6050_IMU_Module.webp?v=1797334381",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/GY-87_HW-290_10-DOF_Sensor_Module_MPU6050_Gyro_Accelerometer_HMC5883L_Compass_and_BMP180_Barometer.png?v=1795179424",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/149_e94fffc3-04c8-4f1e-9f39-86265d955a9a.png?v=1792563058",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Seeed_Studio_XIAO_ESP32-S3_Development_Board_Supports_Wi-Fi_Bluetooth_5.0.png?v=1758520634"
    ],
    "description": "6-axis motion sensing module.",
    "specs": "Material ID: IOT-SEN-00048\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 179,
    "name": "ESP8266",
    "category": "Microcontrollers",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_9dc4aeb9-81d7-48c8-bc8c-963a8e66f9ca.png?v=1752210615",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_9dc4aeb9-81d7-48c8-bc8c-963a8e66f9ca.png?v=1752210615",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/51wy76q0icl_e36eddcd-6c05-4f3a-8279-bffebf1ed2aa.jpg?v=1743775624",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/20_765999b1-b08d-40bf-8beb-28f95aca53a3.png?v=1743773067",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/ESP-01_9eed0bff-093f-44cb-b8c1-43e256739baf.png?v=1743775609"
    ],
    "description": "Wi-Fi enabled microcontroller module.",
    "specs": "Material ID: IOT-MCU-00015\nCategory: Microcontrollers\nUnit: pcs"
  },
  {
    "id": 180,
    "name": "MQ2 Sensor",
    "category": "Sensors",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0068.webp?v=1798110656",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0068.webp?v=1798110656",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/mq2-sensor_1.jpg?v=1743775101",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0067.webp?v=1798112602",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/Pulse_38.png?v=1743775093"
    ],
    "description": "Smoke and gas detection sensor.",
    "specs": "Material ID: IOT-SEN-00049\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 181,
    "name": "MQ3 Sensor",
    "category": "Sensors",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/Untitleddesign_7.jpg?v=1743775540",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/Untitleddesign_7.jpg?v=1743775540",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0068.webp?v=1798110656",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/ootdty-mq-4-font-b-methane-b-font-font-b-gas-b-font-font-b-sensor.jpg?v=1743775836",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/mq-6-bb__25821.1561069989.jpg?v=1743775541"
    ],
    "description": "Alcohol detection sensor.",
    "specs": "Material ID: IOT-SEN-00050\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 182,
    "name": "MQ7 Sensor",
    "category": "Sensors",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/102_adabc2ab-2023-4f74-889b-f53cbc000aeb.png?v=1752210600",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/102_adabc2ab-2023-4f74-889b-f53cbc000aeb.png?v=1752210600",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0068.webp?v=1798110656",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/98_327ebe31-60a3-401a-bd51-bbfccf8e6a89.png?v=1752210968",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/Untitleddesign_7.jpg?v=1743775540"
    ],
    "description": "Carbon monoxide detection sensor.",
    "specs": "Material ID: IOT-SEN-00051\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 183,
    "name": "Touch Sensor",
    "category": "Sensors",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/223.jpg?v=1743775356",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/223.jpg?v=1743775356",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/90_3a3ff8ba-8d29-40c1-b206-e0a81a1f12a2.png?v=1743775359",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_0a333c14-90a8-4f52-923a-dfcd13054cda.png?v=1743773627",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/new_products_24.png?v=1754390461"
    ],
    "description": "Detects touch input.",
    "specs": "Material ID: IOT-SEN-00052\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 184,
    "name": "Buzzer Module",
    "category": "Actuators",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/download_89.jpg?v=1743775547",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/download_89.jpg?v=1743775547",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/33_f0623be0-a39c-4d28-bddc-cd836cd49b5e.png?v=1743773168",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/PCB_Mounted_Active_Buzzer_Module.png?v=1774874574",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/9vbuzzer.jpg?v=1744008524"
    ],
    "description": "Ready-to-use sound alert module.",
    "specs": "Material ID: IOT-ACT-00017\nCategory: Actuators\nUnit: pcs"
  },
  {
    "id": 185,
    "name": "Buzzer Bare",
    "category": "Actuators",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/33_f0623be0-a39c-4d28-bddc-cd836cd49b5e.png?v=1743773168",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/33_f0623be0-a39c-4d28-bddc-cd836cd49b5e.png?v=1743773168",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/9vbuzzer.jpg?v=1744008524",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/download_89.jpg?v=1743775547",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_871d6a26-cd02-40d5-a05f-c07f2ccba3c0.jpg?v=1743773762"
    ],
    "description": "Basic sound generating component.",
    "specs": "Material ID: IOT-ACT-00018\nCategory: Actuators\nUnit: pcs"
  },
  {
    "id": 186,
    "name": "Soil Sensor",
    "category": "Sensors",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0084.webp?v=1798459388",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0084.webp?v=1798459388",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_a84452cd-aeec-448b-b695-3f0e5fddef08.png?v=1743774777",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Soil_Moisture_Sensor_Plant_Watering_Alarm_Alerter.png?v=1763638926",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/9_1be19a54-3c56-49ac-a2f8-f3798c6a33c6.png?v=1765440327"
    ],
    "description": "Measures soil moisture level.",
    "specs": "Material ID: IOT-SEN-00053\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 187,
    "name": "PIR Sensor",
    "category": "Sensors",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/318r6x5h6yl.jpg?v=1743774801",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/318r6x5h6yl.jpg?v=1743774801",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/18_d061be98-064d-4b22-8b22-abff5c6597d0.png?v=1767599046",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/56_4549b9e9-92de-4b4e-ace4-c06faa436b75.png?v=1767612554",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/31_c31776fb-ce52-457c-bbb7-67440426d08c.png?v=1767601327"
    ],
    "description": "Detects human motion.",
    "specs": "Material ID: IOT-SEN-00054\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 188,
    "name": "5V Relay Module",
    "category": "Actuators",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_Channel_5V_Active_Low_Relay_Board.png?v=1793603652",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_Channel_5V_Active_Low_Relay_Board.png?v=1793603652",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/48_28a4e98b-ffea-4a41-95c1-f9efce3ba29b.png?v=1743775516",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/5V30A1-ChannelRelayModule.png?v=1743773937",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_6ef789cd-5c72-4a24-a5a1-42fe8f662478.png?v=1743775643"
    ],
    "description": "Relay module operating at 5V.",
    "specs": "Material ID: IOT-ACT-00019\nCategory: Actuators\nUnit: pcs"
  },
  {
    "id": 189,
    "name": "L298N Motor Driver",
    "category": "Actuators",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFMC0103.webp?v=1798533195",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFMC0103.webp?v=1798533195",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/41lvtsqhvtl._sr600_315_piwhitestrip_bottomleft_0_35_sclzzzzzzz.jpg?v=1743775841",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/57_8737d57b-fde8-4317-a14d-b8dfb3b33b42.jpg?v=1743774872",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/71_1320287e-94ec-4e79-bf96-0ccc7f170ec6.png?v=1790849559"
    ],
    "description": "Dual DC motor driver module.",
    "specs": "Material ID: IOT-ACT-00020\nCategory: Actuators\nUnit: pcs"
  },
  {
    "id": 190,
    "name": "DHT11 Sensor",
    "category": "Sensors",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0029.webp?v=1798520763",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0029.webp?v=1798520763",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/DHT11_Humidity_Temperature_Sensor_Module.png?v=1780048917",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/dht-11.jpg?v=1743775105",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/87_9d425c7c-de6d-4734-b534-7f0c695d10c2.png?v=1790853155"
    ],
    "description": "Temperature and humidity sensor.",
    "specs": "Material ID: IOT-SEN-00055\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 191,
    "name": "Ultrasonic Sensor",
    "category": "Sensors",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0171.webp?v=1798538159",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0171.webp?v=1798538159",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Waterproof_Ultrasonic_Sensor.png?v=1774252761",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/Ultrasonicsensor.png?v=1743773582",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/hc-sr04-ultrasonic-sensor-mounting-bracket-500x500.jpg?v=1743775013"
    ],
    "description": "Distance measurement sensor.",
    "specs": "Material ID: IOT-SEN-00056\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 192,
    "name": "SD Card Module",
    "category": "Sensors",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_31982c31-1cbc-4ecd-a9f5-9787a24e16ac.png?v=1752210593",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_31982c31-1cbc-4ecd-a9f5-9787a24e16ac.png?v=1752210593",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/sandisk-sdsdhc-32gb-class-10-memory-card-1.jpg?v=1743774753",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFPS0455.webp?v=1798530737",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/97_e30d20ed-ed21-4e9f-96a7-24b5cb7b0886.png?v=1743774586"
    ],
    "description": "Interface for SD card storage.",
    "specs": "Material ID: IOT-SEN-00057\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 193,
    "name": "LDR Module",
    "category": "Sensors",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_Robocraze_TIFSS0055.webp?v=1798527937",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_Robocraze_TIFSS0055.webp?v=1798527937",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/LM393_LDR_Sensor_d9a18258-c10d-4630-8061-7cdb5d78b4e1.png?v=1752209109",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/5mm_LDR_Light_Dependent_Resistor.png?v=1792154264",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0154.webp?v=1798509897"
    ],
    "description": "Light intensity sensing module.",
    "specs": "Material ID: IOT-SEN-00058\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 194,
    "name": "Keypad 4x4",
    "category": "Sensors",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/4x4_keypad__05927.1561065343.jpg?v=1743775798",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/4x4_keypad__05927.1561065343.jpg?v=1743775798",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/4x4-16-key-button-matrix-module-arduino.jpg?v=1743775799",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/2_31.png?v=1743775018",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Arduino_16X2_LCD_Keypad_Shield.png?v=1785404836"
    ],
    "description": "16-key matrix keypad.",
    "specs": "Material ID: IOT-SEN-00059\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 195,
    "name": "Lidar Mini Speed Studio",
    "category": "Sensors",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_VL53LDK_Time-of-Flight_ToF_LIDAR_Laser_Distance_Sensor.png?v=1779434563",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_VL53LDK_Time-of-Flight_ToF_LIDAR_Laser_Distance_Sensor.png?v=1779434563",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_b8f100d3-12dc-47b7-bae4-9ab1771ffbf8.png?v=1747139307",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Laser_Receiver_Module.png?v=1794894470",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/PONO_TSD10-10m_Single-Point_ToF_LiDAR_Distance_Measurement_Sensor_Module.png?v=1785303691"
    ],
    "description": "Compact LiDAR development unit.",
    "specs": "Material ID: IOT-SEN-00060\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 196,
    "name": "RTC8231 Module",
    "category": "Sensors",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/DS3231_RTC_Module_Real_Time_Clock.png?v=1778822199",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/DS3231_RTC_Module_Real_Time_Clock.png?v=1778822199",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/DS3231_Real_Time_Clock_Module_9d1bc491-45a2-4dd4-adf0-30ecc390605c.png?v=1752208921",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/289_e841f7db-7170-4d9d-ac2e-6e066ef2b4c2.png?v=1767079014",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/71fx9hq4o4l._sl1001.jpg?v=1743774470"
    ],
    "description": "Real-time clock module.",
    "specs": "Material ID: IOT-SEN-00061\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 197,
    "name": "Big Lidar V3HP",
    "category": "Sensors",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_VL53LDK_Time-of-Flight_ToF_LIDAR_Laser_Distance_Sensor.png?v=1779434563",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_VL53LDK_Time-of-Flight_ToF_LIDAR_Laser_Distance_Sensor.png?v=1779434563",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/tfmini-micro-lidar-distance-sensor-for-drones-uav-uas-robots-12m3.png?v=1743775261"
    ],
    "description": "Long-range laser distance sensor.",
    "specs": "Material ID: IOT-SEN-00062\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 198,
    "name": "Bluetooth Module",
    "category": "Sensors",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFCC0034.webp?v=1798117763",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFCC0034.webp?v=1798117763",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/hm-10-bluetooth-module-india-800x800_1.jpg?v=1743774664",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/hm.jpg?v=1743775253",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/nrf51822-2.4ghz-wireless-communication-bluetooth-module-800x800.jpg?v=1743774281"
    ],
    "description": "Wireless Bluetooth communication module.",
    "specs": "Material ID: IOT-SEN-00063\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 199,
    "name": "Arduino Mega",
    "category": "Microcontrollers",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Arduino_MEGA_2560_CH340_Board.png?v=1746436827",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Arduino_MEGA_2560_CH340_Board.png?v=1746436827",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Arduino_MEGA_2560_Atmel_R3_compatible_Board.png?v=1789017995",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/mega-wifi-r3-atmega2560nodemcu-esp8266-32mb-memory-usb-ttl-ch340g-compatible-for-arduino-mega-5.jpg?v=1743774622",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/arduino-mega-2560-atmega2560-4.jpg?v=1670580879"
    ],
    "description": "Microcontroller board with many I/O pins.",
    "specs": "Material ID: IOT-MCU-00016\nCategory: Microcontrollers\nUnit: pcs"
  },
  {
    "id": 200,
    "name": "BMP180 Sensor",
    "category": "Sensors",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/robu-1-6.jpg?v=1743775089",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/robu-1-6.jpg?v=1743775089",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/17.png?v=1743775474",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/GY-87_HW-290_10-DOF_Sensor_Module_MPU6050_Gyro_Accelerometer_HMC5883L_Compass_and_BMP180_Barometer.png?v=1795179424",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/74_e79adc38-e82f-4ee6-8a93-dd7425bc2f22.png?v=1743774795"
    ],
    "description": "Pressure and altitude sensor.",
    "specs": "Material ID: IOT-SEN-00064\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 201,
    "name": "ESP Programmer",
    "category": "Accessories",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/ESP32_ESP8266_USB_Type_C_Programmer_with_USB_to_UART_Converter_-7Semi.png?v=1748511947",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/ESP32_ESP8266_USB_Type_C_Programmer_with_USB_to_UART_Converter_-7Semi.png?v=1748511947",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/61v1w_-ahil._sl1500.jpg?v=1743774884",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/ST-Link_V2_Debugger_Programmer_USB.png?v=1790662164",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/224.png?v=1743774893"
    ],
    "description": "Tool for programming ESP devices.",
    "specs": "Material ID: IOT-ACC-00024\nCategory: Accessories\nUnit: pcs"
  },
  {
    "id": 202,
    "name": "High Current Sensor",
    "category": "Sensors",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/111111.jpg?v=1743775081",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/111111.jpg?v=1743775081",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/INA260_Voltage_Current_Power_Sensor_Breakout.webp?v=1745386044",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/19_a4dd5fff-7bb4-466f-ad2b-9dca6ce73f68.png?v=1762414290",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/7Semi_5A_Analog_INA169_DC_Current_Sensor_Breakout_Module.png?v=1766056047"
    ],
    "description": "Measures high electrical currents.",
    "specs": "Material ID: IOT-SEN-00065\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 203,
    "name": "Soil Sensor",
    "category": "Sensors",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0084.webp?v=1798459388",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0084.webp?v=1798459388",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_a84452cd-aeec-448b-b695-3f0e5fddef08.png?v=1743774777",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Soil_Moisture_Sensor_Plant_Watering_Alarm_Alerter.png?v=1763638926",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/9_1be19a54-3c56-49ac-a2f8-f3798c6a33c6.png?v=1765440327"
    ],
    "description": "Soil moisture measurement sensor.",
    "specs": "Material ID: IOT-SEN-00066\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 204,
    "name": "Load cell 5kg",
    "category": "Sensors",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/loadcell-900x900.jpg?v=1743775618",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/loadcell-900x900.jpg?v=1743775618",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/robu-1-14.jpg?v=1743774791",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/8_a2ed8850-73a9-4699-a406-12a8938f8ce3.png?v=1743775606",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_f1b14fe3-3905-4217-b2a7-2311fb62a2b5.jpg?v=1743774792"
    ],
    "description": "Measures weight up to 5 kg.",
    "specs": "Material ID: IOT-SEN-00067\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 205,
    "name": "Colour Sensor",
    "category": "Sensors",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/grab-em-color-sensor-tcs3200-module-original-imaefuyk9dzgmyuy.jpg?v=1743775722",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/grab-em-color-sensor-tcs3200-module-original-imaefuyk9dzgmyuy.jpg?v=1743775722",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/robu-5-1-768x768.jpg?v=1743775328",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/TCS34725_RGB_Color_Recognition_Light_Sensor_Module.png?v=1771998703",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/GY-31_TCS3200_Color_Sensor_Module_Without_Male_Header.png?v=1773815390"
    ],
    "description": "Detects color information.",
    "specs": "Material ID: IOT-SEN-00068\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 206,
    "name": "Regulator Cable",
    "category": "Accessories",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/51xhv5lsp5l._sl1024.jpg?v=1743774654",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/51xhv5lsp5l._sl1024.jpg?v=1743774654",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_87cc3fa0-d670-44f0-ac77-426128b2cb92.png?v=1743774728",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/7_a1ae9967-6067-4a7e-9020-138db7fc0c0b.png?v=1743775508",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/lm.jpg?v=1743775729"
    ],
    "description": "Cable for regulated power supply.",
    "specs": "Material ID: IOT-ACC-00025\nCategory: Accessories\nUnit: pcs"
  },
  {
    "id": 207,
    "name": "MAX30102",
    "category": "Sensors",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0212.webp?v=1798516978",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0212.webp?v=1798516978",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Seeed_Studio_XIAO_ESP32-S3_Development_Board_Supports_Wi-Fi_Bluetooth_5.0.png?v=1758520634",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/MAX30102_3.3_to_5V_Pulse_Oximeter_Heart_Rate_Sensor_Module_Black.png?v=1789022373",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/SmartElex_MAX30101_Photodetector_Breakout_Board.png?v=1762773207"
    ],
    "description": "Heart rate and SpO2 sensor.",
    "specs": "Material ID: IOT-SEN-00069\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 208,
    "name": "JHD204A Display",
    "category": "Actuators",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/JHD-204A-Green-Yellow-Roboticsdna.jpg?v=1743773287",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/JHD-204A-Green-Yellow-Roboticsdna.jpg?v=1743773287",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/3_fa2029ac-ff10-4cfd-bb83-f7aaeae0889d.png?v=1743773956",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/lcd40x2.jpg?v=1743775833",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/97_e30d20ed-ed21-4e9f-96a7-24b5cb7b0886.png?v=1743774586"
    ],
    "description": "20x4 character LCD display.",
    "specs": "Material ID: IOT-ACT-00021\nCategory: Actuators\nUnit: pcs"
  },
  {
    "id": 209,
    "name": "16x2 Display",
    "category": "Actuators",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/16x2_LCD_Blue.jpg?v=1754979517",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/16x2_LCD_Blue.jpg?v=1754979517",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/2_16x2_LCD_Module_Green.png?v=1743775802",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/162.png?v=1743774055",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/08.png?v=1743774059"
    ],
    "description": "16x2 character LCD display.",
    "specs": "Material ID: IOT-ACT-00022\nCategory: Actuators\nUnit: pcs"
  },
  {
    "id": 210,
    "name": "ESP8266 Chip",
    "category": "Microcontrollers",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_9dc4aeb9-81d7-48c8-bc8c-963a8e66f9ca.png?v=1752210615",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_9dc4aeb9-81d7-48c8-bc8c-963a8e66f9ca.png?v=1752210615",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/51wy76q0icl_e36eddcd-6c05-4f3a-8279-bffebf1ed2aa.jpg?v=1743775624",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/71_d96c8ecc-1e4f-44ed-a637-3a0f63bb6ddf.png?v=1767617368",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/esp_12f.jpg?v=1743775510"
    ],
    "description": "Wi-Fi communication IC.",
    "specs": "Material ID: IOT-MCU-00017\nCategory: Microcontrollers\nUnit: pcs"
  },
  {
    "id": 211,
    "name": "Ethernet Module",
    "category": "Accessories",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_43a632f2-acf7-4509-af9c-8a624634865a.png?v=1743772754",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_43a632f2-acf7-4509-af9c-8a624634865a.png?v=1743772754",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_9585b691-3e91-4951-928d-6827aa561e8a.png?v=1752210047",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/ENC28J60_Ethernet_LAN_Module.png?v=1743772901",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_40e7608a-3f1a-49c3-9adb-34f79f56b257.png?v=1747130082"
    ],
    "description": "Enables wired network connectivity.",
    "specs": "Material ID: IOT-ACC-00026\nCategory: Accessories\nUnit: pcs"
  },
  {
    "id": 212,
    "name": "GPS Module",
    "category": "Sensors",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/478.webp?v=1798446004",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/478.webp?v=1798446004",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/9_4ca06813-e249-4d2b-b42e-289e9548c18c.png?v=1743773070",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Radiolink_TS100_V2.0_Mini_GPS_Module.png?v=1772431398",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/WhatsApp_Image_2022-02-22_at_2.53.30_PM-removebg-preview_1a584e4e-b0ac-424c-b534-38ed15d01b9b.png?v=1743775255"
    ],
    "description": "Provides location and navigation data.",
    "specs": "Material ID: IOT-SEN-00070\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 213,
    "name": "RS232 to TTL Converter",
    "category": "Accessories",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/download_42__1.jpg?v=1670581514",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/download_42__1.jpg?v=1670581514",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/2_aadbe563-9aed-4448-a158-e2f4b93d5ca6.png?v=1670581327",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/CP2102USBtoTTLConverter.png?v=1670581362",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/4_Waveshare_USB_TO_RS232_485_TTL_Industrial_Interface_Converter.png?v=1765273212"
    ],
    "description": "Converts RS232 signals to TTL levels.",
    "specs": "Material ID: IOT-ACC-00027\nCategory: Accessories\nUnit: pcs"
  },
  {
    "id": 214,
    "name": "RFID Module",
    "category": "Sensors",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Products_82_7adcfa0c-1ad2-4b96-ba44-a20e7d5a8733.png?v=1752210648",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Products_82_7adcfa0c-1ad2-4b96-ba44-a20e7d5a8733.png?v=1752210648",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/Num_3.png?v=1743774603",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/TIFCC0304.png?v=1766730299",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/B-Type_RFID_Reader_Module_for_Android_Smartphones.png?v=1791280073"
    ],
    "description": "Reads and identifies RFID tags.",
    "specs": "Material ID: IOT-SEN-00071\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 215,
    "name": "Arduino UNO R4",
    "category": "Microcontrollers",
    "price": "₹1,630",
    "mrp": "₹2,038",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/5_Original_Arduino_UNO_EK_R4_Minima_2279a31b-7547-4177-8976-dd95feb86ded.png?v=1752208518",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/5_Original_Arduino_UNO_EK_R4_Minima_2279a31b-7547-4177-8976-dd95feb86ded.png?v=1752208518",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Original_Arduino_UNO_EK_R4_WiFi.webp?v=1744349587",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_5e1706e1-7da4-457e-acd1-df00e8cb89ce.png?v=1752210871",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFC00096.webp?v=1798438472"
    ],
    "description": "A 32-bit microcontroller board for IoT and embedded applications.",
    "specs": "Material ID: IOT-MCU-00018\nCategory: Microcontrollers\nUnit: pcs"
  },
  {
    "id": 216,
    "name": "Touch Screen TFF display",
    "category": "Displays",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 0,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/73007766_1_image-640x640.jpg?v=1743775589",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/73007766_1_image-640x640.jpg?v=1743775589",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/363_c4f116b7-9438-4bfb-837e-4a16f211e499.png?v=1767163355",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/97_e30d20ed-ed21-4e9f-96a7-24b5cb7b0886.png?v=1743774586",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/73007766_1_image-640x640_2eaea4b6-310d-4e5b-8cab-4bdb6f2f7c29.jpg?v=1743773495"
    ],
    "description": "A color display with touch input for interactive device control and data visualization.",
    "specs": "Material ID: IOT-DIS-00001\nCategory: Displays\nUnit: pcs"
  },
  {
    "id": 217,
    "name": "NRFL01 RF antenna module",
    "category": "Sensors",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 2,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/eigyzz1368503922802.jpg?v=1743775617",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/eigyzz1368503922802.jpg?v=1743775617",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/82.png?v=1743775561",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/2.4GHz_Wireless_PCB_Antenna_with_IPEX_U.FL_Connector_-Robocraze.png?v=1783577071",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_c58c6c6e-a86d-4569-92a3-215e6b136d87.png?v=1743775683"
    ],
    "description": "A 2.4 GHz wireless communication module for short-range data transmission.",
    "specs": "Material ID: IOT-SEN-00072\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 218,
    "name": "TEA5767 Stereo FM Radio Module",
    "category": "Sensors",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 2,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/Untitleddesign-2022-05-04T115432.902.png?v=1743775213",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/Untitleddesign-2022-05-04T115432.902.png?v=1743775213",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/16_92bcb229-1688-4b16-9416-6e2f63e3e329.png?v=1792586777"
    ],
    "description": "A compact module for receiving stereo FM radio signals.",
    "specs": "Material ID: IOT-SEN-00073\nCategory: Sensors\nUnit: pcs"
  },
  {
    "id": 219,
    "name": "ESP-32 C5",
    "category": "Microcontrollers",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 2,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/224.png?v=1743774893",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/224.png?v=1743774893",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/128_8db92269-5ded-4450-ac9f-c0cf25a536b3.png?v=1766557913",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/51wy76q0icl_e36eddcd-6c05-4f3a-8279-bffebf1ed2aa.jpg?v=1743775624",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Seeed_Studio_XIAO_ESP32-C6_Development_Board_Supports_Wi-Fi_6_Bluetooth_5.0_Zigbee_Thread.png?v=1758522501"
    ],
    "description": "A low-power microcontroller with Wi-Fi 6 and Bluetooth 5.2 connectivity for IoT applications.",
    "specs": "Material ID: IOT-MCU-00019\nCategory: Microcontrollers\nUnit: pcs"
  },
  {
    "id": 220,
    "name": "4TB Harddisk SSD",
    "category": "Devices",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 1,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Untitled_design_bcfeaea1-7cb6-4587-b22b-9e1fb000e46c.png?v=1752208932",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Untitled_design_bcfeaea1-7cb6-4587-b22b-9e1fb000e46c.png?v=1752208932"
    ],
    "description": "A high-capacity solid-state drive for fast and reliable data storage.",
    "specs": "Material ID: IOT-DEV-00010\nCategory: Devices\nUnit: pcs"
  },
  {
    "id": 221,
    "name": "E88 pro Drone",
    "category": "Devices",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 1,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/5f122ad4b6036dcd8869810c427780c02dcb2648_original.jpg?v=1743774340",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/5f122ad4b6036dcd8869810c427780c02dcb2648_original.jpg?v=1743774340",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/PRODUCT_9_5f8a2742-3b80-4b96-a3d7-860df36dfd88.png?v=1752209868",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_2b650944-ebdb-451f-81cc-d9991b5cce79.png?v=1743769442",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/LiteWing_ESP32-S3_Programmable_Ready_to_Fly_Drone_Development_Board_with_Battery.png?v=1770707976"
    ],
    "description": "Compact, foldable drone with an HD camera for easy aerial photography.",
    "specs": "Material ID: IOT-DEV-00011\nCategory: Devices\nUnit: pcs"
  },
  {
    "id": 222,
    "name": "Drone Quadcopter 450 Frame",
    "category": "Devices",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 1,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/8_dc334785-7234-4cf8-b440-e2bb930d4efc.png?v=1743775480",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/8_dc334785-7234-4cf8-b440-e2bb930d4efc.png?v=1743775480",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/S500_Original_Carbon_Fiber_Quadcopter_Frame_with_Multi-Rotor_PCB_and_High_Landing_Gear_for_FPV_RS4815.png?v=1759215394",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/F450_F550_Quadcopter_High_Landing_Gear_Durable_ABS_Plastic_with_200mm_Ground_Clearance.png?v=1743774121",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/8_3ac75295-e403-4aaf-901a-21164d9a0c9a.png?v=1743775430"
    ],
    "description": "Lightweight and durable frame for DIY drone builds.",
    "specs": "Material ID: IOT-DEV-00012\nCategory: Devices\nUnit: pcs"
  },
  {
    "id": 223,
    "name": "Taparia 1408 Long Needle Nose Mini Plier",
    "category": "Tools",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 1,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/NosePlierNP-01-Robocraze_2.png?v=1743773860",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/NosePlierNP-01-Robocraze_2.png?v=1743773860",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Smooth_Nose_Plier_NP-99.png?v=1792394057",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/MultitecMT-535NosePlier-Robocraze.png?v=1743773869"
    ],
    "description": "The Taparia 1408 Mini Plier is a precision tool for gripping, bending, and cutting small wires.",
    "specs": "Material ID: IOT-TOO-00016\nCategory: Tools\nUnit: pcs"
  },
  {
    "id": 224,
    "name": "ESP32-WROOM-32U",
    "category": "Microcontrollers",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 12,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/ESP32_WROOM_CHIP.png?v=1788348894",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/ESP32_WROOM_CHIP.png?v=1788348894"
    ],
    "description": "ESP32-WROOM-32U is a Wi-Fi and Bluetooth-enabled microcontroller module with an external antenna connector.",
    "specs": "Material ID: IOT-MCU-00020\nCategory: Microcontrollers\nUnit: pcs"
  },
  {
    "id": 225,
    "name": "AMS1117-3.3V-",
    "category": "Devices",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 20,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/61o0feehnol._sy355.jpg?v=1743775560",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/61o0feehnol._sy355.jpg?v=1743775560"
    ],
    "description": "AMS1117-3.3V is a voltage regulator that provides a stable 3.3V output from a higher input voltage.",
    "specs": "Material ID: IOT-DEV-00013\nCategory: Devices\nUnit: pcs"
  },
  {
    "id": 226,
    "name": "Type-C SMD USB Connectors ROHS",
    "category": "Accessories",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 12,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/USB_Type-C_Connector_Breakout_Female.webp?v=1745222458",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/USB_Type-C_Connector_Breakout_Female.webp?v=1745222458",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/USB_Type_C_PCB_Male_Breakout_4_Pin_-7Semi.png?v=1748434115",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/7Semi_USB_Type-A_Female_Connector_Breakout_Board.png?v=1767761395",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/USB_Type_C_Vertical_Female_Breakout_-7Semi.png?v=1748434869"
    ],
    "description": "Type-C SMD USB Connector is a compact, surface-mount USB connector for power supply and data transfer.",
    "specs": "Material ID: IOT-ACC-00028\nCategory: Accessories\nUnit: pcs"
  },
  {
    "id": 227,
    "name": "CH340G SOIC16 USB to Serial TTL",
    "category": "Devices",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 12,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/ch.jpg?v=1743775330",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/ch.jpg?v=1743775330",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/13_ba4f3705-59b2-435f-afff-80b98b10f1ef.png?v=1743773069",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/172_c466e86b-cf70-4c16-9fff-b2829407b2e4.png?v=1767789068",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/173_6981edce-ec03-40e5-ab26-daa253aeac13.png?v=1766988749"
    ],
    "description": "CH340G SOIC16 is a USB-to-Serial communication converter IC.",
    "specs": "Material ID: IOT-DEV-00014\nCategory: Devices\nUnit: pcs"
  },
  {
    "id": 228,
    "name": "SMA Jack Straight PCB Mount",
    "category": "Accessories",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 12,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_1de33a80-747b-4ba4-b84b-4706b7a2e777.png?v=1753182500",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_1de33a80-747b-4ba4-b84b-4706b7a2e777.png?v=1753182500",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/10x-diy-prototype-paper-pcb-universal-experiment-matrix-circuit-board-5x7cm-cfeg-11651.jpg?v=1743775629",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/40x1FemaleBergStrip.png?v=1743775782",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/802.11bgnwirelessLAN_Bluetooth4.1_BLE_._77_dd672f41-ec9b-4f50-861b-7be227a8978c.png?v=1743775780"
    ],
    "description": "SMA Jack is a PCB-mounted RF connector for antenna connections.",
    "specs": "Material ID: IOT-ACC-00029\nCategory: Accessories\nUnit: pcs"
  },
  {
    "id": 229,
    "name": "Tact Switch-TK-063-4 Pin 6.0x3.0 SMD",
    "category": "Accessories",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 100,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Tactile_Push_Button_Switch_Assortment_Kit_180PC_10_Value_6x6mm_4_Pin.png?v=1762913321",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Tactile_Push_Button_Switch_Assortment_Kit_180PC_10_Value_6x6mm_4_Pin.png?v=1762913321",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_61a13ee6-0ac7-4eaa-b49e-3d75ebbc847d.png?v=1743773742",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Tact_Switch_TK-045C_4.5x4.5mm.png?v=1774868566",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/KW11_2-Pin_Tact_Switch_SPST_PCB_Mount_Push_Button.png?v=1795067539"
    ],
    "description": "Tact Switch is a compact 4-pin SMD push-button switch for circuit control.",
    "specs": "Material ID: IOT-ACC-00030\nCategory: Accessories\nUnit: pcs"
  },
  {
    "id": 230,
    "name": "INMP441",
    "category": "Devices",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 12,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0259.webp?v=1798522992",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFSS0259.webp?v=1798522992",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Condenser_Microphone_High-sensitivity_condenser_microphone_for_clear_voice_recording.png?v=1792748350"
    ],
    "description": "INMP441 is a digital MEMS microphone with an I2S audio output.",
    "specs": "Material ID: IOT-DEV-00015\nCategory: Devices\nUnit: pcs"
  },
  {
    "id": 231,
    "name": "CJMCU MCP4725 I2C DAC",
    "category": "Devices",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 12,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/7Semi_MCP4725_12bit_Digital_to_Analog_I2C_Breakout_Module.png?v=1767678487",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/7Semi_MCP4725_12bit_Digital_to_Analog_I2C_Breakout_Module.png?v=1767678487",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/150_7b399e87-0710-4deb-9d9b-cc056eeed0b0.png?v=1767779510",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_ef735d70-a96d-44d3-8e12-5194a8b0f4de.png?v=1747141552",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/413n_mefxbl.jpg?v=1744280854"
    ],
    "description": "CJMCU MCP4725 is a 12-bit I2C digital-to-analog converter module.",
    "specs": "Material ID: IOT-DEV-00016\nCategory: Devices\nUnit: pcs"
  },
  {
    "id": 232,
    "name": "White LED Indication - Discrete 3.35V 2-SMD",
    "category": "Accessories",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 40,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/7Semi_Bright_LED_Module_for_Arduino_ESP32_Projects_-_Robocraze.png?v=1785306665",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/7Semi_Bright_LED_Module_for_Arduino_ESP32_Projects_-_Robocraze.png?v=1785306665",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/sku_9077_1_1.jpg?v=1743775759",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/untitled_design_26__1.jpg?v=1743775112",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/untitled_design_26__2.jpg?v=1743775113"
    ],
    "description": "White LED is a 3.35V surface-mount indicator for visual status indication.",
    "specs": "Material ID: IOT-ACC-00031\nCategory: Accessories\nUnit: pcs"
  },
  {
    "id": 233,
    "name": "5.1kΩ ±1% 125mW",
    "category": "Accessories",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 30,
    "image": "https://cdn.shopify.com/s/files/1/0300/6424/6919/products/5.1k-ohm-resistor_d98aa628-fb80-4712-939c-332f847ddc7c.jpg?v=1654840729",
    "images": [
      "https://cdn.shopify.com/s/files/1/0300/6424/6919/products/5.1k-ohm-resistor_d98aa628-fb80-4712-939c-332f847ddc7c.jpg?v=1654840729"
    ],
    "description": "5.1kΩ resistor with ±1% tolerance and 125mW power rating.",
    "specs": "Material ID: IOT-ACC-00032\nCategory: Accessories\nUnit: pcs"
  },
  {
    "id": 234,
    "name": "330 ohm, ± 1%, 250 mW,",
    "category": "Accessories",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 50,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/330_ohms10.jpg?v=1743774514",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/330_ohms10.jpg?v=1743774514"
    ],
    "description": "330Ω resistor with ±1% tolerance and 250mW power rating.",
    "specs": "Material ID: IOT-ACC-00033\nCategory: Accessories\nUnit: pcs"
  },
  {
    "id": 235,
    "name": "10K Ohm 1% 0.125W(1/8W)",
    "category": "Accessories",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 50,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/10k_ressitor_10.jpg?v=1743774521",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/10k_ressitor_10.jpg?v=1743774521",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1m_ohm10.jpg?v=1743774511",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/22k_ohm_Metal_Film_Resistor_-_pack_of_10.png?v=1785133236",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/100_3.jpg?v=1743775194"
    ],
    "description": "10kΩ resistor with ±1% tolerance and 0.125W power rating.",
    "specs": "Material ID: IOT-ACC-00034\nCategory: Accessories\nUnit: pcs"
  },
  {
    "id": 236,
    "name": "10uF 25V Capacitor - 805 SMD Package",
    "category": "Accessories",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 50,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_9c907714-0a39-4b07-ab1f-9c4a75738828.png?v=1743772751",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_9c907714-0a39-4b07-ab1f-9c4a75738828.png?v=1743772751",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_37e8c8c3-63c5-43b2-b221-4c3947615549.png?v=1743773608",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/220_F_25V_Electrolytic_Capacitor_Pack_of_5_ba8fb8c8-ebc5-4380-867e-1bcb06576730.png?v=1752209786",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1000uF_25V_Electrolytic_Capacitor_Through_Hole_DIP_-Basic_Components_-Robocraze.png?v=1780914710"
    ],
    "description": "10µF, 25V SMD capacitor in an 0805 package.",
    "specs": "Material ID: IOT-ACC-00035\nCategory: Accessories\nUnit: pcs"
  },
  {
    "id": 237,
    "name": "YIHUA 900M soldering iron tip 3pcs/set(I/B/K)",
    "category": "Accessories",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 1,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/900M-T-1.2D_Soldering_Iron_Tip.png?v=1775109695",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/900M-T-1.2D_Soldering_Iron_Tip.png?v=1775109695",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/900M-T-2C_Soldering_bit.png?v=1775040760",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/900M-T-0.8D_Soldering_Bit.png?v=1775108767",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/900M-T-3.2D_Soldering_Tip.png?v=1775112289"
    ],
    "description": "Set of 3 soldering iron tips (I, B, K) for precision soldering.",
    "specs": "Material ID: IOT-ACC-00036\nCategory: Accessories\nUnit: pcs"
  },
  {
    "id": 238,
    "name": "Large Space Fire and Water Resistant Lipo Battery Bag",
    "category": "Accessories",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 2,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_70f6e8e8-b696-419c-8ced-b226f3326a59.png?v=1743773542",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_70f6e8e8-b696-419c-8ced-b226f3326a59.png?v=1743773542",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Robocraze_TIFPS0455.webp?v=1798530737",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_d3869c1c-4444-4895-b75b-526a16abe6a8.png?v=1752208633",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/TP4056_1A_Li-Ion_Battery_Charging_Protection_Module_Micro_USB.png?v=1783333826"
    ],
    "description": "Fire- and water-resistant storage bag for safe LiPo battery storage and protection.",
    "specs": "Material ID: IOT-ACC-00037\nCategory: Accessories\nUnit: pcs"
  },
  {
    "id": 239,
    "name": "Pro-Range 11.1V 8000mAh 30C 3S Lithium Polymer Battery Pack",
    "category": "Power",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 1,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/NeuroFLY_11.1V_2200mAh_3S_18650_Li-Ion_Battery_Pack_2C_3S1P_with_DC_Jack_4-Pin_JST_Connector.png?v=1791357722",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/NeuroFLY_11.1V_2200mAh_3S_18650_Li-Ion_Battery_Pack_2C_3S1P_with_DC_Jack_4-Pin_JST_Connector.png?v=1791357722",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/NeuroFLY_11.1V_2200mAh_3S1P_3C_18650_Li-ion_Battery_Pack.png?v=1793361077",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/NeuroFLY_11.1V_2500mAh_3S1P_10C_NMC_Li-Ion_Battery_Pack_18650_with_4-Pin_JST_Female_DC_Jack_Amass_Connector.png?v=1794900285",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/NeuroFLY_11.1V_4400mAh_3S2P_18650_Li-Ion_Battery_Pack_with_Amass_Nylon_T_Connector.png?v=1793365026"
    ],
    "description": "11.1V 8000mAh 3S LiPo battery pack with a 30C discharge rate.",
    "specs": "Material ID: IOT-POW-00011\nCategory: Power\nUnit: pcs"
  },
  {
    "id": 240,
    "name": "3 Pin JST XH 2.54mm Pitch Plug and Socket with Cable",
    "category": "Accessories",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 20,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/ezgif.com-gif-maker_60__1.jpg?v=1743774481",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/ezgif.com-gif-maker_60__1.jpg?v=1743774481",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/download_82938124-64e2-4a15-855b-8ddb0ce396b4.jpg?v=1743774339",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/5_04c59928-61f3-448c-b1b3-acab90ce0c26.png?v=1743773913",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/5_b243fd19-59e2-4ec8-9ed7-6c1187c1b004.png?v=1743773915"
    ],
    "description": "3-pin JST-XH 2.54mm connector with cable for secure electrical connections.",
    "specs": "Material ID: IOT-ACC-00038\nCategory: Accessories\nUnit: pcs"
  },
  {
    "id": 241,
    "name": "5 Pin JST XH 2.54mm Pitch Plug and Socket with Cable",
    "category": "Accessories",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 10,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/ezgif.com-gif-maker_60__1.jpg?v=1743774481",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/ezgif.com-gif-maker_60__1.jpg?v=1743774481",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/download_82938124-64e2-4a15-855b-8ddb0ce396b4.jpg?v=1743774339",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/40x1FemaleBergStrip.png?v=1743775782",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/Pre-Crimped_Cables_6_colors_15cm_b02c3a2a-e164-4cab-b918-c5aee45f293b.webp?v=1752208380"
    ],
    "description": "5-pin JST-XH 2.54mm connector with cable for secure electrical connections.",
    "specs": "Material ID: IOT-ACC-00039\nCategory: Accessories\nUnit: pcs"
  },
  {
    "id": 242,
    "name": "ULN2003AN-XBLW-Seven channels 50V 500mA DIP",
    "category": "Devices",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 5,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/ULN2003_7-Channel_Darlington_Transistor_Array_IC_DIP-16_Package.png?v=1792585243",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/ULN2003_7-Channel_Darlington_Transistor_Array_IC_DIP-16_Package.png?v=1792585243"
    ],
    "description": "ULN2003AN is a 7-channel Darlington transistor array for driving high-current loads up to 500mA.",
    "specs": "Material ID: IOT-DEV-00017\nCategory: Devices\nUnit: pcs"
  },
  {
    "id": 243,
    "name": "5V Passive Buzzer-10 Pcs.",
    "category": "Devices",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 1,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/33_f0623be0-a39c-4d28-bddc-cd836cd49b5e.png?v=1743773168",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/33_f0623be0-a39c-4d28-bddc-cd836cd49b5e.png?v=1743773168",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/download_89.jpg?v=1743775547",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/9vbuzzer.jpg?v=1744008524",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_871d6a26-cd02-40d5-a05f-c07f2ccba3c0.jpg?v=1743773762"
    ],
    "description": "5V passive buzzer for generating sound signals and alerts.",
    "specs": "Material ID: IOT-DEV-00018\nCategory: Devices\nUnit: pcs"
  },
  {
    "id": 244,
    "name": "XY302 3 Pin Screw Terminal Block Connector– 3.5mm Pitch",
    "category": "Accessories",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 30,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/4f76cc11-47d5-42ad-9afe-97aa473d07ad-1000x1000.jpg?v=1743774648",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/4f76cc11-47d5-42ad-9afe-97aa473d07ad-1000x1000.jpg?v=1743774648",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/40x1FemaleBergStrip.png?v=1743775782",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/3_15761855-3923-46bb-b4d2-a2e4964ca745.png?v=1743773965",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/40x2FemaleBergStrip.png?v=1743775784"
    ],
    "description": "3-pin XY302 screw terminal block for secure wire connections with 3.5mm pitch.",
    "specs": "Material ID: IOT-ACC-00040\nCategory: Accessories\nUnit: pcs"
  },
  {
    "id": 245,
    "name": "BC547 NPN DIP Transistor",
    "category": "Devices",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 30,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/bc558-pnp-epitaxial-silicon-transistor-1-800x8001.jpg?v=1743775778",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/bc558-pnp-epitaxial-silicon-transistor-1-800x8001.jpg?v=1743775778",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/BC107_NPN_General_Purpose_Transistor_Metal_can_package.png?v=1755692762",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/bc547-npn-silicon-transistor-1-800x8005.jpg?v=1743775791",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/BC548_NPN_Transistor_Pack_of_5_5c943013-9647-4245-ab81-5ac35ae38bac.png?v=1752210973"
    ],
    "description": "BC547 is a general-purpose NPN transistor for switching and amplification applications.",
    "specs": "Material ID: IOT-DEV-00019\nCategory: Devices\nUnit: pcs"
  },
  {
    "id": 246,
    "name": "5mm Green DIP LED",
    "category": "Accessories",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 30,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_42b82dcf-7ea1-437f-baad-72db3dc49f12.png?v=1743772752",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/1_42b82dcf-7ea1-437f-baad-72db3dc49f12.png?v=1743772752",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/10mm_Green_LED_3_fd10bbce-1152-4901-9119-d6094ce407fa.png?v=1752208821",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/37_116c9668-c686-4a3b-aeb2-e046eae461c2.png?v=1743773184",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/5V_LED_Traffic_Light_Module.png?v=1762931309"
    ],
    "description": "5mm green DIP LED for visual indication and status signaling.",
    "specs": "Material ID: IOT-ACC-00041\nCategory: Accessories\nUnit: pcs"
  },
  {
    "id": 247,
    "name": "RM065-102(1K)-BOCHEN-±25% 100mW 1kΩ Plugin Potentiometers",
    "category": "Accessories",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 10,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/B100K_3-Pin_Linear_Potentiometer_with_Metal_Shaft.png?v=1786001601",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/B100K_3-Pin_Linear_Potentiometer_with_Metal_Shaft.png?v=1786001601",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/Potentiometer1M.png?v=1743773792",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/Potentiometer1M_e7467a9b-49ae-4592-b36c-92d2146095a7.png?v=1743773784",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/100ohm_3296W_Trimpot_Pack_of_5.png?v=1782979821"
    ],
    "description": "RM065-102 is a 1kΩ adjustable potentiometer for variable resistance control.",
    "specs": "Material ID: IOT-ACC-00042\nCategory: Accessories\nUnit: pcs"
  },
  {
    "id": 248,
    "name": "RM065-103(10K)-BOCHEN-±25% 100mW 10kΩ Plugin Potentiometers",
    "category": "Accessories",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 10,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/B100K_3-Pin_Linear_Potentiometer_with_Metal_Shaft.png?v=1786001601",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/B100K_3-Pin_Linear_Potentiometer_with_Metal_Shaft.png?v=1786001601",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/100k_Dual-Gang_6-Pin_Rotary_Carbon_Potentiometer_0.2W_15mm.png?v=1787814263",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/10K_Ohm_Linear_Slide_Potentiometer.png?v=1789984369",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/Potentiometer1M_2c6c9a32-7500-4f0a-8ed5-733a8b95d5cf.png?v=1743773790"
    ],
    "description": "RM065-103 is a 10kΩ adjustable potentiometer for variable resistance control.",
    "specs": "Material ID: IOT-ACC-00043\nCategory: Accessories\nUnit: pcs"
  },
  {
    "id": 249,
    "name": "LM358P PDIP-8 High Gain Operational Amplifier",
    "category": "Devices",
    "price": "₹299",
    "mrp": "₹374",
    "badge": "",
    "stock": 10,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_2.png?v=1743775793",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/1_2.png?v=1743775793",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/tpa3116-2-1-channel-dc-12v-24v-2-50w-100w-xh-m139-digital-original-imaf9d4zmkkwmbpj.jpg?v=1743774725",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/lm324.jpg?v=1743775794"
    ],
    "description": "LM358P is a dual operational amplifier used for signal amplification and processing.",
    "specs": "Material ID: IOT-DEV-00020\nCategory: Devices\nUnit: pcs"
  },
  {
    "id": 250,
    "name": "ESP 32 Cam",
    "category": "Microcontrollers",
    "price": "₹699",
    "mrp": "₹874",
    "badge": "",
    "stock": 5,
    "image": "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/ESP32S_CAM_WiFi_Development_Board_with_RHYX-M21-45_Camera_Module.png?v=1787817202",
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/ESP32S_CAM_WiFi_Development_Board_with_RHYX-M21-45_Camera_Module.png?v=1787817202",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/224.png?v=1743774893",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/products/24.png?v=1743775477",
      "https://cdn.shopify.com/s/files/1/0559/1970/6265/files/128_8db92269-5ded-4450-ac9f-c0cf25a536b3.png?v=1766557913"
    ],
    "description": "ESP32-CAM Wi-Fi and Bluetooth camera development module.",
    "specs": "Material ID: N/A\nCategory: Microcontrollers\nUnit: pcs"
  }
];

export const PRODUCTS = INITIAL_PRODUCTS;
