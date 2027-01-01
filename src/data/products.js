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
    "image": "/products/004-auto-alligned-fso-module/1.jpg",
    "images": [
      "/products/004-auto-alligned-fso-module/1.jpg"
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
    "image": "/products/005-vlc-fso-hybrid-optical-communication-kit/1.jpg",
    "images": [
      "/products/005-vlc-fso-hybrid-optical-communication-kit/1.jpg"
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
    "image": "/products/007-mlx90614-non-contact-ir-thermometer/1.jpg",
    "images": [
      "/products/007-mlx90614-non-contact-ir-thermometer/1.jpg"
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
    "image": "/products/008-ph-sensor-probe-signal-board-e-g-ph-4502c/1.jpg",
    "images": [
      "/products/008-ph-sensor-probe-signal-board-e-g-ph-4502c/1.jpg"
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
    "image": "/products/009-tds-sensor-analog-e-g-gravity-tds/1.jpg",
    "images": [
      "/products/009-tds-sensor-analog-e-g-gravity-tds/1.jpg"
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
    "image": "/products/010-turbidity-sensor-e-g-sen0189/1.jpg",
    "images": [
      "/products/010-turbidity-sensor-e-g-sen0189/1.jpg"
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
    "image": "/products/012-ultrasonic-sensor-hc-sr04/1.jpg",
    "images": [
      "/products/012-ultrasonic-sensor-hc-sr04/1.jpg"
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
    "image": "/products/014-mq-gas-sensors-series/1.jpg",
    "images": [
      "/products/014-mq-gas-sensors-series/1.jpg"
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
    "image": "/products/015-sht10-temperature-and-humidity/1.jpg",
    "images": [
      "/products/015-sht10-temperature-and-humidity/1.jpg"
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
    "image": "/products/016-ecg-sensor-ad8232-module/1.jpg",
    "images": [
      "/products/016-ecg-sensor-ad8232-module/1.jpg"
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
    "image": "/products/017-ds18b20-digital-temperature-sensor/1.jpg",
    "images": [
      "/products/017-ds18b20-digital-temperature-sensor/1.jpg"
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
    "image": "/products/018-dht11-temperature-and-humidity/1.jpg",
    "images": [
      "/products/018-dht11-temperature-and-humidity/1.jpg"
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
    "image": "/products/019-iot-kit-esp-32-pcb/1.png",
    "images": [
      "/products/019-iot-kit-esp-32-pcb/1.png",
      "/products/019-iot-kit-esp-32-pcb/2.jpg",
      "/products/019-iot-kit-esp-32-pcb/3.jpg",
      "/products/019-iot-kit-esp-32-pcb/4.jpg"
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
    "image": "/products/020-pcb-for-lora-module/1.jpg",
    "images": [
      "/products/020-pcb-for-lora-module/1.jpg",
      "/products/020-pcb-for-lora-module/2.png",
      "/products/020-pcb-for-lora-module/3.png",
      "/products/020-pcb-for-lora-module/4.png"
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
    "image": "/products/021-led-halogin-light/1.jpg",
    "images": [
      "/products/021-led-halogin-light/1.jpg",
      "/products/021-led-halogin-light/2.jpg",
      "/products/021-led-halogin-light/3.jpg",
      "/products/021-led-halogin-light/4.jpg"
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
    "image": "/products/022-hp-catridge/1.jpg",
    "images": [
      "/products/022-hp-catridge/1.jpg",
      "/products/022-hp-catridge/2.jpg"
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
    "image": "/products/023-canon-catridge/1.jpg",
    "images": [
      "/products/023-canon-catridge/1.jpg"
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
    "image": "/products/024-line-following-car/1.jpg",
    "images": [
      "/products/024-line-following-car/1.jpg",
      "/products/024-line-following-car/2.jpg",
      "/products/024-line-following-car/3.png",
      "/products/024-line-following-car/4.jpg"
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
    "image": "/products/025-water-sprinkling-robot/1.jpg",
    "images": [
      "/products/025-water-sprinkling-robot/1.jpg",
      "/products/025-water-sprinkling-robot/2.jpg",
      "/products/025-water-sprinkling-robot/3.jpg",
      "/products/025-water-sprinkling-robot/4.jpg"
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
    "image": "/products/026-anemometer-sensor/1.jpg",
    "images": [
      "/products/026-anemometer-sensor/1.jpg",
      "/products/026-anemometer-sensor/2.jpg",
      "/products/026-anemometer-sensor/3.jpg",
      "/products/026-anemometer-sensor/4.jpg"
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
    "image": "/products/027-bread-board/1.jpg",
    "images": [
      "/products/027-bread-board/1.jpg",
      "/products/027-bread-board/2.jpg",
      "/products/027-bread-board/3.png",
      "/products/027-bread-board/4.jpg"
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
    "image": "/products/028-crossbow-box/1.jpg",
    "images": [
      "/products/028-crossbow-box/1.jpg",
      "/products/028-crossbow-box/2.jpg",
      "/products/028-crossbow-box/3.jpg",
      "/products/028-crossbow-box/4.png"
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
    "image": "/products/029-vahaankabach-module/1.jpg",
    "images": [
      "/products/029-vahaankabach-module/1.jpg",
      "/products/029-vahaankabach-module/2.jpg",
      "/products/029-vahaankabach-module/3.jpg",
      "/products/029-vahaankabach-module/4.jpg"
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
    "image": "/products/030-d-link-cable-tester/1.jpg",
    "images": [
      "/products/030-d-link-cable-tester/1.jpg",
      "/products/030-d-link-cable-tester/2.jpg",
      "/products/030-d-link-cable-tester/3.jpg",
      "/products/030-d-link-cable-tester/4.jpg"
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
    "image": "/products/031-benchmark-fiber-opticslink-forx500/1.jpg",
    "images": [
      "/products/031-benchmark-fiber-opticslink-forx500/1.jpg",
      "/products/031-benchmark-fiber-opticslink-forx500/2.jpg"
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
    "image": "/products/032-benchmark-fiber-opticslink-forx500mini/1.jpg",
    "images": [
      "/products/032-benchmark-fiber-opticslink-forx500mini/1.jpg",
      "/products/032-benchmark-fiber-opticslink-forx500mini/2.jpg"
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
    "image": "/products/033-benchmark-fiber-opticslink-forx300/1.jpg",
    "images": [
      "/products/033-benchmark-fiber-opticslink-forx300/1.jpg",
      "/products/033-benchmark-fiber-opticslink-forx300/2.jpg"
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
    "image": "/products/034-benchmark-fiber-opticslink-forx300-mini/1.jpg",
    "images": [
      "/products/034-benchmark-fiber-opticslink-forx300-mini/1.jpg",
      "/products/034-benchmark-fiber-opticslink-forx300-mini/2.jpg"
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
    "image": "/products/035-benchmark-fiber-opticslink-forx200/1.jpg",
    "images": [
      "/products/035-benchmark-fiber-opticslink-forx200/1.jpg",
      "/products/035-benchmark-fiber-opticslink-forx200/2.jpg"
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
    "image": "/products/036-benchmark-power-supply-psd-15/1.jpg",
    "images": [
      "/products/036-benchmark-power-supply-psd-15/1.jpg",
      "/products/036-benchmark-power-supply-psd-15/2.png",
      "/products/036-benchmark-power-supply-psd-15/3.jpg",
      "/products/036-benchmark-power-supply-psd-15/4.jpg"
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
    "image": "/products/037-benchmark-power-supply-lan-tps/1.jpg",
    "images": [
      "/products/037-benchmark-power-supply-lan-tps/1.jpg",
      "/products/037-benchmark-power-supply-lan-tps/2.png",
      "/products/037-benchmark-power-supply-lan-tps/3.jpg",
      "/products/037-benchmark-power-supply-lan-tps/4.jpg"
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
    "image": "/products/038-waterpump-rollergold/1.jpg",
    "images": [
      "/products/038-waterpump-rollergold/1.jpg",
      "/products/038-waterpump-rollergold/2.jpg",
      "/products/038-waterpump-rollergold/3.png",
      "/products/038-waterpump-rollergold/4.jpg"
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
    "image": "/products/039-waterpump-lexpure/1.jpg",
    "images": [
      "/products/039-waterpump-lexpure/1.jpg",
      "/products/039-waterpump-lexpure/2.jpg",
      "/products/039-waterpump-lexpure/3.png",
      "/products/039-waterpump-lexpure/4.jpg"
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
    "image": "/products/040-3d-printer-accessories/1.png",
    "images": [
      "/products/040-3d-printer-accessories/1.png",
      "/products/040-3d-printer-accessories/2.png",
      "/products/040-3d-printer-accessories/3.png",
      "/products/040-3d-printer-accessories/4.png"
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
    "image": "/products/041-soldering-station/1.jpg",
    "images": [
      "/products/041-soldering-station/1.jpg",
      "/products/041-soldering-station/2.png",
      "/products/041-soldering-station/3.jpg",
      "/products/041-soldering-station/4.png"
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
    "image": "/products/042-printer-canon/1.jpg",
    "images": [
      "/products/042-printer-canon/1.jpg",
      "/products/042-printer-canon/2.png",
      "/products/042-printer-canon/3.jpg",
      "/products/042-printer-canon/4.jpg"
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
    "image": "/products/043-old-printer/1.jpg",
    "images": [
      "/products/043-old-printer/1.jpg",
      "/products/043-old-printer/2.jpg",
      "/products/043-old-printer/3.jpg",
      "/products/043-old-printer/4.jpg"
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
    "image": "/products/044-battery-holder/1.jpg",
    "images": [
      "/products/044-battery-holder/1.jpg",
      "/products/044-battery-holder/2.jpg",
      "/products/044-battery-holder/3.png",
      "/products/044-battery-holder/4.png"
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
    "image": "/products/045-rfid-tag-card/1.jpg",
    "images": [
      "/products/045-rfid-tag-card/1.jpg",
      "/products/045-rfid-tag-card/2.jpg",
      "/products/045-rfid-tag-card/3.png",
      "/products/045-rfid-tag-card/4.jpg"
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
    "image": "/products/046-neo-6m-gps/1.jpg",
    "images": [
      "/products/046-neo-6m-gps/1.jpg",
      "/products/046-neo-6m-gps/2.png",
      "/products/046-neo-6m-gps/3.jpg",
      "/products/046-neo-6m-gps/4.jpg"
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
    "image": "/products/047-joystick-module/1.jpg",
    "images": [
      "/products/047-joystick-module/1.jpg",
      "/products/047-joystick-module/2.jpg",
      "/products/047-joystick-module/3.jpg",
      "/products/047-joystick-module/4.jpg"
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
    "image": "/products/048-lm2596-module/1.jpg",
    "images": [
      "/products/048-lm2596-module/1.jpg",
      "/products/048-lm2596-module/2.jpg",
      "/products/048-lm2596-module/3.jpg",
      "/products/048-lm2596-module/4.jpg"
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
    "image": "/products/049-5v-relay-module/1.jpg",
    "images": [
      "/products/049-5v-relay-module/1.jpg",
      "/products/049-5v-relay-module/2.jpg",
      "/products/049-5v-relay-module/3.png",
      "/products/049-5v-relay-module/4.jpg"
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
    "image": "/products/050-vibration-sensor/1.jpg",
    "images": [
      "/products/050-vibration-sensor/1.jpg",
      "/products/050-vibration-sensor/2.jpg",
      "/products/050-vibration-sensor/3.jpg",
      "/products/050-vibration-sensor/4.jpg"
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
    "image": "/products/051-tds-sensor/1.jpg",
    "images": [
      "/products/051-tds-sensor/1.jpg",
      "/products/051-tds-sensor/2.jpg",
      "/products/051-tds-sensor/3.jpg",
      "/products/051-tds-sensor/4.jpg"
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
    "image": "/products/052-pir-sensor/1.jpg",
    "images": [
      "/products/052-pir-sensor/1.jpg",
      "/products/052-pir-sensor/2.jpg",
      "/products/052-pir-sensor/3.jpg",
      "/products/052-pir-sensor/4.jpg"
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
    "image": "/products/053-soil-sensor/1.jpg",
    "images": [
      "/products/053-soil-sensor/1.jpg",
      "/products/053-soil-sensor/2.jpg",
      "/products/053-soil-sensor/3.jpg",
      "/products/053-soil-sensor/4.jpg"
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
    "image": "/products/054-mq2/1.jpg",
    "images": [
      "/products/054-mq2/1.jpg",
      "/products/054-mq2/2.jpg",
      "/products/054-mq2/3.jpg",
      "/products/054-mq2/4.png"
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
    "image": "/products/055-oled-display/1.jpg",
    "images": [
      "/products/055-oled-display/1.jpg",
      "/products/055-oled-display/2.jpg",
      "/products/055-oled-display/3.jpg",
      "/products/055-oled-display/4.jpg"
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
    "image": "/products/056-green-pcb/1.jpg",
    "images": [
      "/products/056-green-pcb/1.jpg",
      "/products/056-green-pcb/2.png",
      "/products/056-green-pcb/3.png",
      "/products/056-green-pcb/4.png"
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
    "image": "/products/057-hc-sr04-ultrasonic/1.jpg",
    "images": [
      "/products/057-hc-sr04-ultrasonic/1.jpg",
      "/products/057-hc-sr04-ultrasonic/2.png",
      "/products/057-hc-sr04-ultrasonic/3.jpg",
      "/products/057-hc-sr04-ultrasonic/4.png"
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
    "image": "/products/058-bmp180-sensor/1.jpg",
    "images": [
      "/products/058-bmp180-sensor/1.jpg",
      "/products/058-bmp180-sensor/2.png",
      "/products/058-bmp180-sensor/3.jpg",
      "/products/058-bmp180-sensor/4.png"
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
    "image": "/products/059-bh1750-sensor/1.png",
    "images": [
      "/products/059-bh1750-sensor/1.png",
      "/products/059-bh1750-sensor/2.jpg",
      "/products/059-bh1750-sensor/3.jpg",
      "/products/059-bh1750-sensor/4.jpg"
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
    "image": "/products/060-water-temp-sensor/1.jpg",
    "images": [
      "/products/060-water-temp-sensor/1.jpg",
      "/products/060-water-temp-sensor/2.jpg",
      "/products/060-water-temp-sensor/3.jpg",
      "/products/060-water-temp-sensor/4.jpg"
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
    "image": "/products/061-falme-sensor/1.jpg",
    "images": [
      "/products/061-falme-sensor/1.jpg",
      "/products/061-falme-sensor/2.jpg",
      "/products/061-falme-sensor/3.jpg",
      "/products/061-falme-sensor/4.jpg"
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
    "image": "/products/062-mpu6050/1.jpg",
    "images": [
      "/products/062-mpu6050/1.jpg",
      "/products/062-mpu6050/2.jpg",
      "/products/062-mpu6050/3.jpg",
      "/products/062-mpu6050/4.jpg"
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
    "image": "/products/063-ads1115/1.png",
    "images": [
      "/products/063-ads1115/1.png",
      "/products/063-ads1115/2.jpg"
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
    "image": "/products/064-ttp223-touch-screen/1.jpg",
    "images": [
      "/products/064-ttp223-touch-screen/1.jpg",
      "/products/064-ttp223-touch-screen/2.jpg",
      "/products/064-ttp223-touch-screen/3.png",
      "/products/064-ttp223-touch-screen/4.jpg"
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
    "image": "/products/065-ir-sensor/1.jpg",
    "images": [
      "/products/065-ir-sensor/1.jpg",
      "/products/065-ir-sensor/2.jpg",
      "/products/065-ir-sensor/3.png",
      "/products/065-ir-sensor/4.jpg"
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
    "image": "/products/066-female-header/1.png",
    "images": [
      "/products/066-female-header/1.png",
      "/products/066-female-header/2.png",
      "/products/066-female-header/3.jpg",
      "/products/066-female-header/4.jpg"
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
    "image": "/products/067-mq135/1.jpg",
    "images": [
      "/products/067-mq135/1.jpg",
      "/products/067-mq135/2.jpg",
      "/products/067-mq135/3.png",
      "/products/067-mq135/4.png"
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
    "image": "/products/068-male-to-female-header/1.jpg",
    "images": [
      "/products/068-male-to-female-header/1.jpg",
      "/products/068-male-to-female-header/2.png",
      "/products/068-male-to-female-header/3.jpg",
      "/products/068-male-to-female-header/4.jpg"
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
    "image": "/products/069-programming-cable-for-esp32/1.jpg",
    "images": [
      "/products/069-programming-cable-for-esp32/1.jpg",
      "/products/069-programming-cable-for-esp32/2.jpg",
      "/products/069-programming-cable-for-esp32/3.jpg",
      "/products/069-programming-cable-for-esp32/4.jpg"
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
    "image": "/products/070-wire-stripper/1.png",
    "images": [
      "/products/070-wire-stripper/1.png",
      "/products/070-wire-stripper/2.png",
      "/products/070-wire-stripper/3.jpg",
      "/products/070-wire-stripper/4.jpg"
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
    "image": "/products/071-dht11-sensor/1.jpg",
    "images": [
      "/products/071-dht11-sensor/1.jpg",
      "/products/071-dht11-sensor/2.jpg",
      "/products/071-dht11-sensor/3.jpg",
      "/products/071-dht11-sensor/4.jpg"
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
    "image": "/products/072-lithium-ion-battery/1.jpg",
    "images": [
      "/products/072-lithium-ion-battery/1.jpg",
      "/products/072-lithium-ion-battery/2.jpg",
      "/products/072-lithium-ion-battery/3.jpg",
      "/products/072-lithium-ion-battery/4.jpg"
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
    "image": "/products/073-esp-c3/1.jpg",
    "images": [
      "/products/073-esp-c3/1.jpg",
      "/products/073-esp-c3/2.png",
      "/products/073-esp-c3/3.jpg",
      "/products/073-esp-c3/4.jpg"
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
    "image": "/products/074-lithium-ion-battery-3-7v/1.jpg",
    "images": [
      "/products/074-lithium-ion-battery-3-7v/1.jpg",
      "/products/074-lithium-ion-battery-3-7v/2.jpg",
      "/products/074-lithium-ion-battery-3-7v/3.jpg",
      "/products/074-lithium-ion-battery-3-7v/4.jpg"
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
    "image": "/products/075-gear-motor/1.jpg",
    "images": [
      "/products/075-gear-motor/1.jpg",
      "/products/075-gear-motor/2.jpg",
      "/products/075-gear-motor/3.jpg",
      "/products/075-gear-motor/4.png"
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
    "image": "/products/076-raspberry-pi-pico/1.jpg",
    "images": [
      "/products/076-raspberry-pi-pico/1.jpg",
      "/products/076-raspberry-pi-pico/2.jpg",
      "/products/076-raspberry-pi-pico/3.jpg",
      "/products/076-raspberry-pi-pico/4.jpg"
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
    "image": "/products/077-bldc-motor/1.jpg",
    "images": [
      "/products/077-bldc-motor/1.jpg",
      "/products/077-bldc-motor/2.jpg",
      "/products/077-bldc-motor/3.png",
      "/products/077-bldc-motor/4.jpg"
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
    "image": "/products/078-esc/1.jpg",
    "images": [
      "/products/078-esc/1.jpg",
      "/products/078-esc/2.jpg",
      "/products/078-esc/3.png",
      "/products/078-esc/4.jpg"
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
    "image": "/products/079-solder-flux/1.jpg",
    "images": [
      "/products/079-solder-flux/1.jpg",
      "/products/079-solder-flux/2.jpg",
      "/products/079-solder-flux/3.jpg",
      "/products/079-solder-flux/4.jpg"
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
    "image": "/products/080-laser-module/1.jpg",
    "images": [
      "/products/080-laser-module/1.jpg",
      "/products/080-laser-module/2.jpg",
      "/products/080-laser-module/3.jpg",
      "/products/080-laser-module/4.jpg"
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
    "image": "/products/081-buzzer/1.jpg",
    "images": [
      "/products/081-buzzer/1.jpg",
      "/products/081-buzzer/2.jpg",
      "/products/081-buzzer/3.jpg",
      "/products/081-buzzer/4.jpg"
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
    "image": "/products/082-lora-module/1.png",
    "images": [
      "/products/082-lora-module/1.png",
      "/products/082-lora-module/2.jpg",
      "/products/082-lora-module/3.jpg",
      "/products/082-lora-module/4.jpg"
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
    "image": "/products/083-resistor-box-set/1.jpg",
    "images": [
      "/products/083-resistor-box-set/1.jpg",
      "/products/083-resistor-box-set/2.jpg",
      "/products/083-resistor-box-set/3.jpg",
      "/products/083-resistor-box-set/4.jpg"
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
    "image": "/products/084-soldering-bit/1.jpg",
    "images": [
      "/products/084-soldering-bit/1.jpg",
      "/products/084-soldering-bit/2.jpg",
      "/products/084-soldering-bit/3.jpg",
      "/products/084-soldering-bit/4.jpg"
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
    "image": "/products/085-esp32/1.png",
    "images": [
      "/products/085-esp32/1.png",
      "/products/085-esp32/2.jpg",
      "/products/085-esp32/3.jpg",
      "/products/085-esp32/4.jpg"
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
    "image": "/products/086-raspberry-pi-cover/1.jpg",
    "images": [
      "/products/086-raspberry-pi-cover/1.jpg",
      "/products/086-raspberry-pi-cover/2.jpg",
      "/products/086-raspberry-pi-cover/3.jpg",
      "/products/086-raspberry-pi-cover/4.jpg"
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
    "image": "/products/087-esp32-s3/1.jpg",
    "images": [
      "/products/087-esp32-s3/1.jpg",
      "/products/087-esp32-s3/2.jpg",
      "/products/087-esp32-s3/3.jpg",
      "/products/087-esp32-s3/4.jpg"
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
    "image": "/products/088-raspberry-pi-zero/1.jpg",
    "images": [
      "/products/088-raspberry-pi-zero/1.jpg",
      "/products/088-raspberry-pi-zero/2.jpg",
      "/products/088-raspberry-pi-zero/3.jpg",
      "/products/088-raspberry-pi-zero/4.jpg"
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
    "image": "/products/089-lidar-camera-pi1/1.jpg",
    "images": [
      "/products/089-lidar-camera-pi1/1.jpg",
      "/products/089-lidar-camera-pi1/2.jpg",
      "/products/089-lidar-camera-pi1/3.jpg",
      "/products/089-lidar-camera-pi1/4.png"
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
    "image": "/products/090-raspberry-pi-pico/1.jpg",
    "images": [
      "/products/090-raspberry-pi-pico/1.jpg",
      "/products/090-raspberry-pi-pico/2.jpg",
      "/products/090-raspberry-pi-pico/3.jpg",
      "/products/090-raspberry-pi-pico/4.jpg"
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
    "image": "/products/091-raspberry-pi-adapter/1.jpg",
    "images": [
      "/products/091-raspberry-pi-adapter/1.jpg",
      "/products/091-raspberry-pi-adapter/2.jpg",
      "/products/091-raspberry-pi-adapter/3.jpg",
      "/products/091-raspberry-pi-adapter/4.jpg"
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
    "image": "/products/092-accident-detection-module/1.jpg",
    "images": [
      "/products/092-accident-detection-module/1.jpg",
      "/products/092-accident-detection-module/2.jpg",
      "/products/092-accident-detection-module/3.jpg",
      "/products/092-accident-detection-module/4.png"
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
    "image": "/products/093-sd-card-reader/1.jpg",
    "images": [
      "/products/093-sd-card-reader/1.jpg",
      "/products/093-sd-card-reader/2.jpg",
      "/products/093-sd-card-reader/3.jpg",
      "/products/093-sd-card-reader/4.jpg"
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
    "image": "/products/094-esp32/1.png",
    "images": [
      "/products/094-esp32/1.png",
      "/products/094-esp32/2.jpg",
      "/products/094-esp32/3.jpg",
      "/products/094-esp32/4.jpg"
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
    "image": "/products/095-mega-kit/1.jpg",
    "images": [
      "/products/095-mega-kit/1.jpg",
      "/products/095-mega-kit/2.jpg",
      "/products/095-mega-kit/3.jpg",
      "/products/095-mega-kit/4.jpg"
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
    "image": "/products/096-pi-kit/1.jpg",
    "images": [
      "/products/096-pi-kit/1.jpg",
      "/products/096-pi-kit/2.jpg",
      "/products/096-pi-kit/3.jpg",
      "/products/096-pi-kit/4.jpg"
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
    "image": "/products/097-glue-gun/1.jpg",
    "images": [
      "/products/097-glue-gun/1.jpg",
      "/products/097-glue-gun/2.jpg",
      "/products/097-glue-gun/3.jpg",
      "/products/097-glue-gun/4.png"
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
    "image": "/products/098-ph-sensor-module/1.jpg",
    "images": [
      "/products/098-ph-sensor-module/1.jpg",
      "/products/098-ph-sensor-module/2.jpg",
      "/products/098-ph-sensor-module/3.jpg",
      "/products/098-ph-sensor-module/4.jpg"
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
    "image": "/products/099-gps-antenna/1.jpg",
    "images": [
      "/products/099-gps-antenna/1.jpg",
      "/products/099-gps-antenna/2.jpg",
      "/products/099-gps-antenna/3.jpg",
      "/products/099-gps-antenna/4.png"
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
    "image": "/products/100-brown-veroboard/1.png",
    "images": [
      "/products/100-brown-veroboard/1.png",
      "/products/100-brown-veroboard/2.jpg",
      "/products/100-brown-veroboard/3.png",
      "/products/100-brown-veroboard/4.png"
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
    "image": "/products/101-bread-board/1.jpg",
    "images": [
      "/products/101-bread-board/1.jpg",
      "/products/101-bread-board/2.jpg",
      "/products/101-bread-board/3.png",
      "/products/101-bread-board/4.jpg"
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
    "image": "/products/102-esp32-cable/1.jpg",
    "images": [
      "/products/102-esp32-cable/1.jpg",
      "/products/102-esp32-cable/2.jpg",
      "/products/102-esp32-cable/3.png",
      "/products/102-esp32-cable/4.jpg"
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
    "image": "/products/103-12v-adapter/1.jpg",
    "images": [
      "/products/103-12v-adapter/1.jpg",
      "/products/103-12v-adapter/2.jpg",
      "/products/103-12v-adapter/3.jpg",
      "/products/103-12v-adapter/4.jpg"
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
    "image": "/products/104-raspberry-pi5/1.jpg",
    "images": [
      "/products/104-raspberry-pi5/1.jpg",
      "/products/104-raspberry-pi5/2.jpg",
      "/products/104-raspberry-pi5/3.jpg",
      "/products/104-raspberry-pi5/4.jpg"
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
    "image": "/products/105-drone/1.jpg",
    "images": [
      "/products/105-drone/1.jpg",
      "/products/105-drone/2.jpg",
      "/products/105-drone/3.jpg",
      "/products/105-drone/4.jpg"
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
    "image": "/products/106-obd-converter/1.jpg",
    "images": [
      "/products/106-obd-converter/1.jpg",
      "/products/106-obd-converter/2.jpg",
      "/products/106-obd-converter/3.jpg",
      "/products/106-obd-converter/4.jpg"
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
    "image": "/products/107-fpga-board/1.jpg",
    "images": [
      "/products/107-fpga-board/1.jpg",
      "/products/107-fpga-board/2.png",
      "/products/107-fpga-board/3.png",
      "/products/107-fpga-board/4.png"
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
    "image": "/products/108-soldring-iron/1.jpg",
    "images": [
      "/products/108-soldring-iron/1.jpg",
      "/products/108-soldring-iron/2.jpg",
      "/products/108-soldring-iron/3.jpg",
      "/products/108-soldring-iron/4.jpg"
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
    "image": "/products/109-lipo-battery-3-7v/1.jpg",
    "images": [
      "/products/109-lipo-battery-3-7v/1.jpg",
      "/products/109-lipo-battery-3-7v/2.jpg",
      "/products/109-lipo-battery-3-7v/3.jpg",
      "/products/109-lipo-battery-3-7v/4.jpg"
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
    "image": "/products/110-lipo-battery-14-8v/1.jpg",
    "images": [
      "/products/110-lipo-battery-14-8v/1.jpg",
      "/products/110-lipo-battery-14-8v/2.jpg",
      "/products/110-lipo-battery-14-8v/3.jpg",
      "/products/110-lipo-battery-14-8v/4.jpg"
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
    "image": "/products/111-lipo-battery-7-4v/1.jpg",
    "images": [
      "/products/111-lipo-battery-7-4v/1.jpg",
      "/products/111-lipo-battery-7-4v/2.jpg",
      "/products/111-lipo-battery-7-4v/3.jpg",
      "/products/111-lipo-battery-7-4v/4.jpg"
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
    "image": "/products/112-slicon-wire/1.png",
    "images": [
      "/products/112-slicon-wire/1.png",
      "/products/112-slicon-wire/2.jpg",
      "/products/112-slicon-wire/3.png",
      "/products/112-slicon-wire/4.jpg"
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
    "image": "/products/113-inverter-12v/1.jpg",
    "images": [
      "/products/113-inverter-12v/1.jpg",
      "/products/113-inverter-12v/2.jpg",
      "/products/113-inverter-12v/3.jpg",
      "/products/113-inverter-12v/4.jpg"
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
    "image": "/products/114-wire-bundle/1.png",
    "images": [
      "/products/114-wire-bundle/1.png",
      "/products/114-wire-bundle/2.jpg",
      "/products/114-wire-bundle/3.jpg",
      "/products/114-wire-bundle/4.png"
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
    "image": "/products/115-bldc-motor/1.jpg",
    "images": [
      "/products/115-bldc-motor/1.jpg",
      "/products/115-bldc-motor/2.jpg",
      "/products/115-bldc-motor/3.png",
      "/products/115-bldc-motor/4.jpg"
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
    "image": "/products/116-stm32/1.jpg",
    "images": [
      "/products/116-stm32/1.jpg",
      "/products/116-stm32/2.jpg",
      "/products/116-stm32/3.jpg",
      "/products/116-stm32/4.jpg"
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
    "image": "/products/117-antenna/1.png",
    "images": [
      "/products/117-antenna/1.png",
      "/products/117-antenna/2.jpg",
      "/products/117-antenna/3.jpg",
      "/products/117-antenna/4.png"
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
    "image": "/products/118-lora-speed-studio/1.png",
    "images": [
      "/products/118-lora-speed-studio/1.png",
      "/products/118-lora-speed-studio/2.png",
      "/products/118-lora-speed-studio/3.jpg",
      "/products/118-lora-speed-studio/4.jpg"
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
    "image": "/products/119-esc-4-in-1/1.jpg",
    "images": [
      "/products/119-esc-4-in-1/1.jpg",
      "/products/119-esc-4-in-1/2.jpg",
      "/products/119-esc-4-in-1/3.jpg",
      "/products/119-esc-4-in-1/4.jpg"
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
    "image": "/products/120-df-robot-pressure-sensor/1.jpg",
    "images": [
      "/products/120-df-robot-pressure-sensor/1.jpg",
      "/products/120-df-robot-pressure-sensor/2.jpg",
      "/products/120-df-robot-pressure-sensor/3.jpg",
      "/products/120-df-robot-pressure-sensor/4.jpg"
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
    "image": "/products/121-extension-code/1.jpg",
    "images": [
      "/products/121-extension-code/1.jpg",
      "/products/121-extension-code/2.jpg",
      "/products/121-extension-code/3.jpg",
      "/products/121-extension-code/4.jpg"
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
    "image": "/products/122-multicolour-wire/1.jpg",
    "images": [
      "/products/122-multicolour-wire/1.jpg",
      "/products/122-multicolour-wire/2.jpg",
      "/products/122-multicolour-wire/3.png",
      "/products/122-multicolour-wire/4.png"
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
    "image": "/products/123-nex-robotics-development-board/1.png",
    "images": [
      "/products/123-nex-robotics-development-board/1.png",
      "/products/123-nex-robotics-development-board/2.png",
      "/products/123-nex-robotics-development-board/3.jpg",
      "/products/123-nex-robotics-development-board/4.jpg"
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
    "image": "/products/124-8051-development-board/1.jpg",
    "images": [
      "/products/124-8051-development-board/1.jpg",
      "/products/124-8051-development-board/2.jpg",
      "/products/124-8051-development-board/3.jpg",
      "/products/124-8051-development-board/4.png"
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
    "image": "/products/125-vernier-calliper-set/1.jpg",
    "images": [
      "/products/125-vernier-calliper-set/1.jpg"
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
    "image": "/products/126-wix-heat-sleeve/1.jpg",
    "images": [
      "/products/126-wix-heat-sleeve/1.jpg",
      "/products/126-wix-heat-sleeve/2.png",
      "/products/126-wix-heat-sleeve/3.jpg",
      "/products/126-wix-heat-sleeve/4.jpg"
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
    "image": "/products/127-solder-wire/1.jpg",
    "images": [
      "/products/127-solder-wire/1.jpg",
      "/products/127-solder-wire/2.jpg",
      "/products/127-solder-wire/3.jpg",
      "/products/127-solder-wire/4.jpg"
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
    "image": "/products/128-jlcpcb-drone-rx-pcb/1.png",
    "images": [
      "/products/128-jlcpcb-drone-rx-pcb/1.png",
      "/products/128-jlcpcb-drone-rx-pcb/2.jpg",
      "/products/128-jlcpcb-drone-rx-pcb/3.png",
      "/products/128-jlcpcb-drone-rx-pcb/4.jpg"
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
    "image": "/products/129-jlcpcb-drone-tx-pcb/1.png",
    "images": [
      "/products/129-jlcpcb-drone-tx-pcb/1.png",
      "/products/129-jlcpcb-drone-tx-pcb/2.jpg",
      "/products/129-jlcpcb-drone-tx-pcb/3.jpg",
      "/products/129-jlcpcb-drone-tx-pcb/4.jpg"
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
    "image": "/products/130-jlcpcb-grove-module-pcb/1.png",
    "images": [
      "/products/130-jlcpcb-grove-module-pcb/1.png",
      "/products/130-jlcpcb-grove-module-pcb/2.jpg",
      "/products/130-jlcpcb-grove-module-pcb/3.png",
      "/products/130-jlcpcb-grove-module-pcb/4.jpg"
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
    "image": "/products/131-drone-propeller/1.jpg",
    "images": [
      "/products/131-drone-propeller/1.jpg",
      "/products/131-drone-propeller/2.jpg",
      "/products/131-drone-propeller/3.jpg",
      "/products/131-drone-propeller/4.jpg"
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
    "image": "/products/132-landing-stand/1.jpg",
    "images": [
      "/products/132-landing-stand/1.jpg",
      "/products/132-landing-stand/2.png",
      "/products/132-landing-stand/3.jpg",
      "/products/132-landing-stand/4.jpg"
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
    "image": "/products/133-arduino-cable/1.jpg",
    "images": [
      "/products/133-arduino-cable/1.jpg",
      "/products/133-arduino-cable/2.jpg",
      "/products/133-arduino-cable/3.jpg",
      "/products/133-arduino-cable/4.jpg"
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
    "image": "/products/134-electrostatic-band/1.jpg",
    "images": [
      "/products/134-electrostatic-band/1.jpg",
      "/products/134-electrostatic-band/2.jpg",
      "/products/134-electrostatic-band/3.jpg",
      "/products/134-electrostatic-band/4.png"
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
    "image": "/products/135-defective-raspberry-pi5/1.jpg",
    "images": [
      "/products/135-defective-raspberry-pi5/1.jpg",
      "/products/135-defective-raspberry-pi5/2.jpg",
      "/products/135-defective-raspberry-pi5/3.jpg",
      "/products/135-defective-raspberry-pi5/4.jpg"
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
    "image": "/products/136-5v-adapter/1.jpg",
    "images": [
      "/products/136-5v-adapter/1.jpg",
      "/products/136-5v-adapter/2.jpg",
      "/products/136-5v-adapter/3.jpg",
      "/products/136-5v-adapter/4.jpg"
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
    "image": "/products/137-ph-sensor-module/1.jpg",
    "images": [
      "/products/137-ph-sensor-module/1.jpg",
      "/products/137-ph-sensor-module/2.jpg",
      "/products/137-ph-sensor-module/3.jpg",
      "/products/137-ph-sensor-module/4.jpg"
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
    "image": "/products/138-bod-sensor/1.jpg",
    "images": [
      "/products/138-bod-sensor/1.jpg",
      "/products/138-bod-sensor/2.jpg",
      "/products/138-bod-sensor/3.jpg",
      "/products/138-bod-sensor/4.jpg"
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
    "image": "/products/139-ir-sensor/1.jpg",
    "images": [
      "/products/139-ir-sensor/1.jpg",
      "/products/139-ir-sensor/2.jpg",
      "/products/139-ir-sensor/3.png",
      "/products/139-ir-sensor/4.jpg"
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
    "image": "/products/140-imu9250-sensor/1.jpg",
    "images": [
      "/products/140-imu9250-sensor/1.jpg",
      "/products/140-imu9250-sensor/2.jpg",
      "/products/140-imu9250-sensor/3.jpg",
      "/products/140-imu9250-sensor/4.jpg"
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
    "image": "/products/141-ecg-sensor/1.png",
    "images": [
      "/products/141-ecg-sensor/1.png",
      "/products/141-ecg-sensor/2.jpg",
      "/products/141-ecg-sensor/3.jpg",
      "/products/141-ecg-sensor/4.jpg"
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
    "image": "/products/142-stepper-motor-driver/1.jpg",
    "images": [
      "/products/142-stepper-motor-driver/1.jpg",
      "/products/142-stepper-motor-driver/2.jpg",
      "/products/142-stepper-motor-driver/3.jpg",
      "/products/142-stepper-motor-driver/4.png"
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
    "image": "/products/143-ultrasonic-sensor/1.jpg",
    "images": [
      "/products/143-ultrasonic-sensor/1.jpg",
      "/products/143-ultrasonic-sensor/2.jpg",
      "/products/143-ultrasonic-sensor/3.png",
      "/products/143-ultrasonic-sensor/4.jpg"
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
    "image": "/products/144-mq2-sensor/1.jpg",
    "images": [
      "/products/144-mq2-sensor/1.jpg",
      "/products/144-mq2-sensor/2.jpg",
      "/products/144-mq2-sensor/3.jpg",
      "/products/144-mq2-sensor/4.png"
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
    "image": "/products/145-industrial-animometer/1.png",
    "images": [
      "/products/145-industrial-animometer/1.png",
      "/products/145-industrial-animometer/2.png",
      "/products/145-industrial-animometer/3.jpg",
      "/products/145-industrial-animometer/4.jpg"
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
    "image": "/products/146-lan/1.jpg",
    "images": [
      "/products/146-lan/1.jpg",
      "/products/146-lan/2.jpg",
      "/products/146-lan/3.jpg",
      "/products/146-lan/4.jpg"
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
    "image": "/products/147-mq7-sensor/1.jpg",
    "images": [
      "/products/147-mq7-sensor/1.jpg",
      "/products/147-mq7-sensor/2.jpg",
      "/products/147-mq7-sensor/3.jpg",
      "/products/147-mq7-sensor/4.jpg"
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
    "image": "/products/148-relay/1.jpg",
    "images": [
      "/products/148-relay/1.jpg",
      "/products/148-relay/2.jpg",
      "/products/148-relay/3.jpg",
      "/products/148-relay/4.jpg"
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
    "image": "/products/149-buzzer/1.jpg",
    "images": [
      "/products/149-buzzer/1.jpg",
      "/products/149-buzzer/2.jpg",
      "/products/149-buzzer/3.jpg",
      "/products/149-buzzer/4.jpg"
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
    "image": "/products/150-tds-sensor/1.jpg",
    "images": [
      "/products/150-tds-sensor/1.jpg",
      "/products/150-tds-sensor/2.jpg",
      "/products/150-tds-sensor/3.jpg",
      "/products/150-tds-sensor/4.jpg"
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
    "image": "/products/151-wire-stripper/1.png",
    "images": [
      "/products/151-wire-stripper/1.png",
      "/products/151-wire-stripper/2.png",
      "/products/151-wire-stripper/3.jpg",
      "/products/151-wire-stripper/4.jpg"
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
    "image": "/products/152-plair/1.jpg",
    "images": [
      "/products/152-plair/1.jpg",
      "/products/152-plair/2.jpg",
      "/products/152-plair/3.png",
      "/products/152-plair/4.jpg"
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
    "image": "/products/153-screwdriver-set/1.jpg",
    "images": [
      "/products/153-screwdriver-set/1.jpg",
      "/products/153-screwdriver-set/2.jpg",
      "/products/153-screwdriver-set/3.png",
      "/products/153-screwdriver-set/4.jpg"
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
    "image": "/products/154-soldring-stand/1.jpg",
    "images": [
      "/products/154-soldring-stand/1.jpg",
      "/products/154-soldring-stand/2.jpg",
      "/products/154-soldring-stand/3.jpg",
      "/products/154-soldring-stand/4.jpg"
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
    "image": "/products/155-glue-stick/1.png",
    "images": [
      "/products/155-glue-stick/1.png",
      "/products/155-glue-stick/2.png",
      "/products/155-glue-stick/3.jpg",
      "/products/155-glue-stick/4.png"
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
    "image": "/products/156-wire-cutter/1.png",
    "images": [
      "/products/156-wire-cutter/1.png",
      "/products/156-wire-cutter/2.jpg",
      "/products/156-wire-cutter/3.png",
      "/products/156-wire-cutter/4.jpg"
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
    "image": "/products/157-weight-meter/1.png",
    "images": [
      "/products/157-weight-meter/1.png",
      "/products/157-weight-meter/2.jpg",
      "/products/157-weight-meter/3.jpg",
      "/products/157-weight-meter/4.jpg"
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
    "image": "/products/158-gps-antenna/1.jpg",
    "images": [
      "/products/158-gps-antenna/1.jpg",
      "/products/158-gps-antenna/2.jpg",
      "/products/158-gps-antenna/3.jpg",
      "/products/158-gps-antenna/4.png"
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
    "image": "/products/159-desolder-wire/1.jpg",
    "images": [
      "/products/159-desolder-wire/1.jpg",
      "/products/159-desolder-wire/2.jpg",
      "/products/159-desolder-wire/3.jpg",
      "/products/159-desolder-wire/4.png"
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
    "image": "/products/160-raspberry-pi-ad-da-extension-board/1.jpg",
    "images": [
      "/products/160-raspberry-pi-ad-da-extension-board/1.jpg",
      "/products/160-raspberry-pi-ad-da-extension-board/2.jpg",
      "/products/160-raspberry-pi-ad-da-extension-board/3.jpg",
      "/products/160-raspberry-pi-ad-da-extension-board/4.jpg"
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
    "image": "/products/161-raspberry-pi3-camera/1.png",
    "images": [
      "/products/161-raspberry-pi3-camera/1.png",
      "/products/161-raspberry-pi3-camera/2.jpg",
      "/products/161-raspberry-pi3-camera/3.png",
      "/products/161-raspberry-pi3-camera/4.png"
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
    "image": "/products/162-ip67-box/1.jpg",
    "images": [
      "/products/162-ip67-box/1.jpg",
      "/products/162-ip67-box/2.jpg",
      "/products/162-ip67-box/3.jpg",
      "/products/162-ip67-box/4.jpg"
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
    "image": "/products/163-male-header/1.png",
    "images": [
      "/products/163-male-header/1.png",
      "/products/163-male-header/2.png",
      "/products/163-male-header/3.jpg",
      "/products/163-male-header/4.jpg"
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
    "image": "/products/164-female-header/1.png",
    "images": [
      "/products/164-female-header/1.png",
      "/products/164-female-header/2.png",
      "/products/164-female-header/3.jpg",
      "/products/164-female-header/4.jpg"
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
    "image": "/products/165-arduino-uno/1.png",
    "images": [
      "/products/165-arduino-uno/1.png",
      "/products/165-arduino-uno/2.jpg",
      "/products/165-arduino-uno/3.jpg",
      "/products/165-arduino-uno/4.jpg"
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
    "image": "/products/166-4-channel-relay/1.jpg",
    "images": [
      "/products/166-4-channel-relay/1.jpg",
      "/products/166-4-channel-relay/2.jpg",
      "/products/166-4-channel-relay/3.jpg",
      "/products/166-4-channel-relay/4.jpg"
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
    "image": "/products/167-servo-motor/1.jpg",
    "images": [
      "/products/167-servo-motor/1.jpg",
      "/products/167-servo-motor/2.jpg",
      "/products/167-servo-motor/3.jpg",
      "/products/167-servo-motor/4.jpg"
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
    "image": "/products/168-dc-pump/1.jpg",
    "images": [
      "/products/168-dc-pump/1.jpg",
      "/products/168-dc-pump/2.jpg",
      "/products/168-dc-pump/3.jpg",
      "/products/168-dc-pump/4.jpg"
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
    "image": "/products/169-dc-motor/1.jpg",
    "images": [
      "/products/169-dc-motor/1.jpg",
      "/products/169-dc-motor/2.jpg",
      "/products/169-dc-motor/3.jpg",
      "/products/169-dc-motor/4.jpg"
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
    "image": "/products/170-bo-gear-motor/1.jpg",
    "images": [
      "/products/170-bo-gear-motor/1.jpg",
      "/products/170-bo-gear-motor/2.jpg",
      "/products/170-bo-gear-motor/3.jpg",
      "/products/170-bo-gear-motor/4.jpg"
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
    "image": "/products/171-stepper-motor/1.jpg",
    "images": [
      "/products/171-stepper-motor/1.jpg",
      "/products/171-stepper-motor/2.jpg",
      "/products/171-stepper-motor/3.png",
      "/products/171-stepper-motor/4.jpg"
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
    "image": "/products/172-zmpt-voltage-sensor/1.jpg",
    "images": [
      "/products/172-zmpt-voltage-sensor/1.jpg",
      "/products/172-zmpt-voltage-sensor/2.jpg",
      "/products/172-zmpt-voltage-sensor/3.jpg",
      "/products/172-zmpt-voltage-sensor/4.jpg"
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
    "image": "/products/173-current-sensor/1.jpg",
    "images": [
      "/products/173-current-sensor/1.jpg",
      "/products/173-current-sensor/2.jpg",
      "/products/173-current-sensor/3.jpg",
      "/products/173-current-sensor/4.jpg"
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
    "image": "/products/174-flame-sensor/1.jpg",
    "images": [
      "/products/174-flame-sensor/1.jpg",
      "/products/174-flame-sensor/2.jpg",
      "/products/174-flame-sensor/3.jpg",
      "/products/174-flame-sensor/4.jpg"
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
    "image": "/products/175-ir-sensor/1.jpg",
    "images": [
      "/products/175-ir-sensor/1.jpg",
      "/products/175-ir-sensor/2.jpg",
      "/products/175-ir-sensor/3.png",
      "/products/175-ir-sensor/4.jpg"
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
    "image": "/products/176-lm2596-module/1.jpg",
    "images": [
      "/products/176-lm2596-module/1.jpg",
      "/products/176-lm2596-module/2.jpg",
      "/products/176-lm2596-module/3.jpg",
      "/products/176-lm2596-module/4.jpg"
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
    "image": "/products/177-esp32/1.png",
    "images": [
      "/products/177-esp32/1.png",
      "/products/177-esp32/2.jpg",
      "/products/177-esp32/3.jpg",
      "/products/177-esp32/4.jpg"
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
    "image": "/products/178-mpu6050/1.jpg",
    "images": [
      "/products/178-mpu6050/1.jpg",
      "/products/178-mpu6050/2.jpg",
      "/products/178-mpu6050/3.jpg",
      "/products/178-mpu6050/4.jpg"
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
    "image": "/products/179-esp8266/1.jpg",
    "images": [
      "/products/179-esp8266/1.jpg",
      "/products/179-esp8266/2.jpg",
      "/products/179-esp8266/3.jpg",
      "/products/179-esp8266/4.png"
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
    "image": "/products/180-mq2-sensor/1.jpg",
    "images": [
      "/products/180-mq2-sensor/1.jpg",
      "/products/180-mq2-sensor/2.jpg",
      "/products/180-mq2-sensor/3.jpg",
      "/products/180-mq2-sensor/4.png"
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
    "image": "/products/181-mq3-sensor/1.jpg",
    "images": [
      "/products/181-mq3-sensor/1.jpg",
      "/products/181-mq3-sensor/2.jpg",
      "/products/181-mq3-sensor/3.jpg",
      "/products/181-mq3-sensor/4.jpg"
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
    "image": "/products/182-mq7-sensor/1.jpg",
    "images": [
      "/products/182-mq7-sensor/1.jpg",
      "/products/182-mq7-sensor/2.jpg",
      "/products/182-mq7-sensor/3.jpg",
      "/products/182-mq7-sensor/4.jpg"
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
    "image": "/products/183-touch-sensor/1.jpg",
    "images": [
      "/products/183-touch-sensor/1.jpg",
      "/products/183-touch-sensor/2.jpg",
      "/products/183-touch-sensor/3.png",
      "/products/183-touch-sensor/4.jpg"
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
    "image": "/products/184-buzzer-module/1.jpg",
    "images": [
      "/products/184-buzzer-module/1.jpg",
      "/products/184-buzzer-module/2.jpg",
      "/products/184-buzzer-module/3.jpg",
      "/products/184-buzzer-module/4.jpg"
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
    "image": "/products/185-buzzer-bare/1.jpg",
    "images": [
      "/products/185-buzzer-bare/1.jpg",
      "/products/185-buzzer-bare/2.jpg",
      "/products/185-buzzer-bare/3.jpg",
      "/products/185-buzzer-bare/4.jpg"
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
    "image": "/products/186-soil-sensor/1.jpg",
    "images": [
      "/products/186-soil-sensor/1.jpg",
      "/products/186-soil-sensor/2.jpg",
      "/products/186-soil-sensor/3.jpg",
      "/products/186-soil-sensor/4.jpg"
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
    "image": "/products/187-pir-sensor/1.jpg",
    "images": [
      "/products/187-pir-sensor/1.jpg",
      "/products/187-pir-sensor/2.jpg",
      "/products/187-pir-sensor/3.jpg",
      "/products/187-pir-sensor/4.jpg"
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
    "image": "/products/188-5v-relay-module/1.jpg",
    "images": [
      "/products/188-5v-relay-module/1.jpg",
      "/products/188-5v-relay-module/2.jpg",
      "/products/188-5v-relay-module/3.png",
      "/products/188-5v-relay-module/4.jpg"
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
    "image": "/products/189-l298n-motor-driver/1.jpg",
    "images": [
      "/products/189-l298n-motor-driver/1.jpg",
      "/products/189-l298n-motor-driver/2.jpg",
      "/products/189-l298n-motor-driver/3.jpg",
      "/products/189-l298n-motor-driver/4.jpg"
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
    "image": "/products/190-dht11-sensor/1.jpg",
    "images": [
      "/products/190-dht11-sensor/1.jpg",
      "/products/190-dht11-sensor/2.jpg",
      "/products/190-dht11-sensor/3.jpg",
      "/products/190-dht11-sensor/4.jpg"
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
    "image": "/products/191-ultrasonic-sensor/1.jpg",
    "images": [
      "/products/191-ultrasonic-sensor/1.jpg",
      "/products/191-ultrasonic-sensor/2.jpg",
      "/products/191-ultrasonic-sensor/3.png",
      "/products/191-ultrasonic-sensor/4.jpg"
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
    "image": "/products/192-sd-card-module/1.jpg",
    "images": [
      "/products/192-sd-card-module/1.jpg",
      "/products/192-sd-card-module/2.jpg",
      "/products/192-sd-card-module/3.jpg",
      "/products/192-sd-card-module/4.jpg"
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
    "image": "/products/193-ldr-module/1.jpg",
    "images": [
      "/products/193-ldr-module/1.jpg",
      "/products/193-ldr-module/2.jpg",
      "/products/193-ldr-module/3.jpg",
      "/products/193-ldr-module/4.jpg"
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
    "image": "/products/194-keypad-4x4/1.jpg",
    "images": [
      "/products/194-keypad-4x4/1.jpg",
      "/products/194-keypad-4x4/2.jpg",
      "/products/194-keypad-4x4/3.png",
      "/products/194-keypad-4x4/4.jpg"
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
    "image": "/products/195-lidar-mini-speed-studio/1.jpg",
    "images": [
      "/products/195-lidar-mini-speed-studio/1.jpg",
      "/products/195-lidar-mini-speed-studio/2.jpg",
      "/products/195-lidar-mini-speed-studio/3.jpg",
      "/products/195-lidar-mini-speed-studio/4.jpg"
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
    "image": "/products/196-rtc8231-module/1.jpg",
    "images": [
      "/products/196-rtc8231-module/1.jpg",
      "/products/196-rtc8231-module/2.jpg",
      "/products/196-rtc8231-module/3.jpg",
      "/products/196-rtc8231-module/4.jpg"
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
    "image": "/products/197-big-lidar-v3hp/1.jpg",
    "images": [
      "/products/197-big-lidar-v3hp/1.jpg",
      "/products/197-big-lidar-v3hp/2.png"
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
    "image": "/products/198-bluetooth-module/1.jpg",
    "images": [
      "/products/198-bluetooth-module/1.jpg",
      "/products/198-bluetooth-module/2.jpg",
      "/products/198-bluetooth-module/3.jpg",
      "/products/198-bluetooth-module/4.jpg"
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
    "image": "/products/199-arduino-mega/1.jpg",
    "images": [
      "/products/199-arduino-mega/1.jpg",
      "/products/199-arduino-mega/2.jpg",
      "/products/199-arduino-mega/3.jpg",
      "/products/199-arduino-mega/4.jpg"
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
    "image": "/products/200-bmp180-sensor/1.jpg",
    "images": [
      "/products/200-bmp180-sensor/1.jpg",
      "/products/200-bmp180-sensor/2.png",
      "/products/200-bmp180-sensor/3.jpg",
      "/products/200-bmp180-sensor/4.png"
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
    "image": "/products/201-esp-programmer/1.jpg",
    "images": [
      "/products/201-esp-programmer/1.jpg",
      "/products/201-esp-programmer/2.jpg",
      "/products/201-esp-programmer/3.jpg",
      "/products/201-esp-programmer/4.png"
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
    "image": "/products/202-high-current-sensor/1.jpg",
    "images": [
      "/products/202-high-current-sensor/1.jpg",
      "/products/202-high-current-sensor/2.jpg",
      "/products/202-high-current-sensor/3.jpg",
      "/products/202-high-current-sensor/4.jpg"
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
    "image": "/products/203-soil-sensor/1.jpg",
    "images": [
      "/products/203-soil-sensor/1.jpg",
      "/products/203-soil-sensor/2.jpg",
      "/products/203-soil-sensor/3.jpg",
      "/products/203-soil-sensor/4.jpg"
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
    "image": "/products/204-load-cell-5kg/1.jpg",
    "images": [
      "/products/204-load-cell-5kg/1.jpg",
      "/products/204-load-cell-5kg/2.jpg",
      "/products/204-load-cell-5kg/3.jpg",
      "/products/204-load-cell-5kg/4.jpg"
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
    "image": "/products/205-colour-sensor/1.jpg",
    "images": [
      "/products/205-colour-sensor/1.jpg",
      "/products/205-colour-sensor/2.jpg",
      "/products/205-colour-sensor/3.jpg",
      "/products/205-colour-sensor/4.jpg"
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
    "image": "/products/206-regulator-cable/1.jpg",
    "images": [
      "/products/206-regulator-cable/1.jpg",
      "/products/206-regulator-cable/2.png",
      "/products/206-regulator-cable/3.jpg",
      "/products/206-regulator-cable/4.jpg"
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
    "image": "/products/207-max30102/1.jpg",
    "images": [
      "/products/207-max30102/1.jpg",
      "/products/207-max30102/2.jpg",
      "/products/207-max30102/3.jpg",
      "/products/207-max30102/4.jpg"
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
    "image": "/products/208-jhd204a-display/1.jpg",
    "images": [
      "/products/208-jhd204a-display/1.jpg",
      "/products/208-jhd204a-display/2.png",
      "/products/208-jhd204a-display/3.jpg",
      "/products/208-jhd204a-display/4.jpg"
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
    "image": "/products/209-16x2-display/1.jpg",
    "images": [
      "/products/209-16x2-display/1.jpg",
      "/products/209-16x2-display/2.jpg",
      "/products/209-16x2-display/3.png",
      "/products/209-16x2-display/4.png"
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
    "image": "/products/210-esp8266-chip/1.jpg",
    "images": [
      "/products/210-esp8266-chip/1.jpg",
      "/products/210-esp8266-chip/2.jpg",
      "/products/210-esp8266-chip/3.jpg",
      "/products/210-esp8266-chip/4.jpg"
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
    "image": "/products/211-ethernet-module/1.jpg",
    "images": [
      "/products/211-ethernet-module/1.jpg",
      "/products/211-ethernet-module/2.jpg",
      "/products/211-ethernet-module/3.jpg",
      "/products/211-ethernet-module/4.jpg"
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
    "image": "/products/212-gps-module/1.jpg",
    "images": [
      "/products/212-gps-module/1.jpg",
      "/products/212-gps-module/2.jpg",
      "/products/212-gps-module/3.jpg",
      "/products/212-gps-module/4.png"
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
    "image": "/products/213-rs232-to-ttl-converter/1.jpg",
    "images": [
      "/products/213-rs232-to-ttl-converter/1.jpg",
      "/products/213-rs232-to-ttl-converter/2.png",
      "/products/213-rs232-to-ttl-converter/3.png",
      "/products/213-rs232-to-ttl-converter/4.jpg"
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
    "image": "/products/214-rfid-module/1.jpg",
    "images": [
      "/products/214-rfid-module/1.jpg",
      "/products/214-rfid-module/2.png",
      "/products/214-rfid-module/3.jpg",
      "/products/214-rfid-module/4.jpg"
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
    "image": "/products/215-arduino-uno-r4/1.jpg",
    "images": [
      "/products/215-arduino-uno-r4/1.jpg",
      "/products/215-arduino-uno-r4/2.jpg",
      "/products/215-arduino-uno-r4/3.png",
      "/products/215-arduino-uno-r4/4.jpg"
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
    "image": "/products/216-touch-screen-tff-display/1.jpg",
    "images": [
      "/products/216-touch-screen-tff-display/1.jpg",
      "/products/216-touch-screen-tff-display/2.jpg",
      "/products/216-touch-screen-tff-display/3.jpg",
      "/products/216-touch-screen-tff-display/4.jpg"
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
    "image": "/products/217-nrfl01-rf-antenna-module/1.jpg",
    "images": [
      "/products/217-nrfl01-rf-antenna-module/1.jpg",
      "/products/217-nrfl01-rf-antenna-module/2.png",
      "/products/217-nrfl01-rf-antenna-module/3.jpg",
      "/products/217-nrfl01-rf-antenna-module/4.png"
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
    "image": "/products/218-tea5767-stereo-fm-radio-module/1.png",
    "images": [
      "/products/218-tea5767-stereo-fm-radio-module/1.png",
      "/products/218-tea5767-stereo-fm-radio-module/2.jpg"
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
    "image": "/products/219-esp-32-c5/1.png",
    "images": [
      "/products/219-esp-32-c5/1.png",
      "/products/219-esp-32-c5/2.jpg",
      "/products/219-esp-32-c5/3.jpg",
      "/products/219-esp-32-c5/4.jpg"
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
    "image": "/products/220-4tb-harddisk-ssd/1.jpg",
    "images": [
      "/products/220-4tb-harddisk-ssd/1.jpg"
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
    "image": "/products/221-e88-pro-drone/1.jpg",
    "images": [
      "/products/221-e88-pro-drone/1.jpg",
      "/products/221-e88-pro-drone/2.jpg",
      "/products/221-e88-pro-drone/3.jpg",
      "/products/221-e88-pro-drone/4.jpg"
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
    "image": "/products/222-drone-quadcopter-450-frame/1.png",
    "images": [
      "/products/222-drone-quadcopter-450-frame/1.png",
      "/products/222-drone-quadcopter-450-frame/2.jpg",
      "/products/222-drone-quadcopter-450-frame/3.png",
      "/products/222-drone-quadcopter-450-frame/4.jpg"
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
    "image": "/products/223-taparia-1408-long-needle-nose-mini-plier/1.png",
    "images": [
      "/products/223-taparia-1408-long-needle-nose-mini-plier/1.png",
      "/products/223-taparia-1408-long-needle-nose-mini-plier/2.jpg",
      "/products/223-taparia-1408-long-needle-nose-mini-plier/3.png"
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
    "image": "/products/224-esp32-wroom-32u/1.jpg",
    "images": [
      "/products/224-esp32-wroom-32u/1.jpg"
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
    "image": "/products/225-ams1117-3-3v/1.jpg",
    "images": [
      "/products/225-ams1117-3-3v/1.jpg"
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
    "image": "/products/226-type-c-smd-usb-connectors-rohs/1.jpg",
    "images": [
      "/products/226-type-c-smd-usb-connectors-rohs/1.jpg",
      "/products/226-type-c-smd-usb-connectors-rohs/2.jpg",
      "/products/226-type-c-smd-usb-connectors-rohs/3.jpg",
      "/products/226-type-c-smd-usb-connectors-rohs/4.jpg"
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
    "image": "/products/227-ch340g-soic16-usb-to-serial-ttl/1.jpg",
    "images": [
      "/products/227-ch340g-soic16-usb-to-serial-ttl/1.jpg",
      "/products/227-ch340g-soic16-usb-to-serial-ttl/2.jpg",
      "/products/227-ch340g-soic16-usb-to-serial-ttl/3.jpg",
      "/products/227-ch340g-soic16-usb-to-serial-ttl/4.jpg"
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
    "image": "/products/228-sma-jack-straight-pcb-mount/1.jpg",
    "images": [
      "/products/228-sma-jack-straight-pcb-mount/1.jpg",
      "/products/228-sma-jack-straight-pcb-mount/2.jpg",
      "/products/228-sma-jack-straight-pcb-mount/3.png",
      "/products/228-sma-jack-straight-pcb-mount/4.jpg"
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
    "image": "/products/229-tact-switch-tk-063-4-pin-6-0x3-0-smd/1.jpg",
    "images": [
      "/products/229-tact-switch-tk-063-4-pin-6-0x3-0-smd/1.jpg",
      "/products/229-tact-switch-tk-063-4-pin-6-0x3-0-smd/2.png",
      "/products/229-tact-switch-tk-063-4-pin-6-0x3-0-smd/3.jpg",
      "/products/229-tact-switch-tk-063-4-pin-6-0x3-0-smd/4.jpg"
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
    "image": "/products/230-inmp441/1.jpg",
    "images": [
      "/products/230-inmp441/1.jpg",
      "/products/230-inmp441/2.jpg"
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
    "image": "/products/231-cjmcu-mcp4725-i2c-dac/1.jpg",
    "images": [
      "/products/231-cjmcu-mcp4725-i2c-dac/1.jpg",
      "/products/231-cjmcu-mcp4725-i2c-dac/2.jpg",
      "/products/231-cjmcu-mcp4725-i2c-dac/3.jpg",
      "/products/231-cjmcu-mcp4725-i2c-dac/4.jpg"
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
    "image": "/products/232-white-led-indication-discrete-3-35v-2-smd/1.jpg",
    "images": [
      "/products/232-white-led-indication-discrete-3-35v-2-smd/1.jpg",
      "/products/232-white-led-indication-discrete-3-35v-2-smd/2.jpg",
      "/products/232-white-led-indication-discrete-3-35v-2-smd/3.jpg",
      "/products/232-white-led-indication-discrete-3-35v-2-smd/4.jpg"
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
    "image": "/products/233-5-1k-1-125mw/1.jpg",
    "images": [
      "/products/233-5-1k-1-125mw/1.jpg"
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
    "image": "/products/234-330-ohm-1-250-mw/1.jpg",
    "images": [
      "/products/234-330-ohm-1-250-mw/1.jpg"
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
    "image": "/products/235-10k-ohm-1-0-125w-1-8w/1.jpg",
    "images": [
      "/products/235-10k-ohm-1-0-125w-1-8w/1.jpg",
      "/products/235-10k-ohm-1-0-125w-1-8w/2.jpg",
      "/products/235-10k-ohm-1-0-125w-1-8w/3.jpg",
      "/products/235-10k-ohm-1-0-125w-1-8w/4.jpg"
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
    "image": "/products/236-10uf-25v-capacitor-805-smd-package/1.jpg",
    "images": [
      "/products/236-10uf-25v-capacitor-805-smd-package/1.jpg",
      "/products/236-10uf-25v-capacitor-805-smd-package/2.png",
      "/products/236-10uf-25v-capacitor-805-smd-package/3.jpg",
      "/products/236-10uf-25v-capacitor-805-smd-package/4.jpg"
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
    "image": "/products/237-yihua-900m-soldering-iron-tip-3pcs-set-i-b-k/1.jpg",
    "images": [
      "/products/237-yihua-900m-soldering-iron-tip-3pcs-set-i-b-k/1.jpg",
      "/products/237-yihua-900m-soldering-iron-tip-3pcs-set-i-b-k/2.jpg",
      "/products/237-yihua-900m-soldering-iron-tip-3pcs-set-i-b-k/3.jpg",
      "/products/237-yihua-900m-soldering-iron-tip-3pcs-set-i-b-k/4.jpg"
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
    "image": "/products/238-large-space-fire-and-water-resistant-lipo-bat/1.png",
    "images": [
      "/products/238-large-space-fire-and-water-resistant-lipo-bat/1.png",
      "/products/238-large-space-fire-and-water-resistant-lipo-bat/2.jpg",
      "/products/238-large-space-fire-and-water-resistant-lipo-bat/3.jpg",
      "/products/238-large-space-fire-and-water-resistant-lipo-bat/4.jpg"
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
    "image": "/products/239-pro-range-11-1v-8000mah-30c-3s-lithium-polyme/1.jpg",
    "images": [
      "/products/239-pro-range-11-1v-8000mah-30c-3s-lithium-polyme/1.jpg",
      "/products/239-pro-range-11-1v-8000mah-30c-3s-lithium-polyme/2.jpg",
      "/products/239-pro-range-11-1v-8000mah-30c-3s-lithium-polyme/3.jpg",
      "/products/239-pro-range-11-1v-8000mah-30c-3s-lithium-polyme/4.jpg"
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
    "image": "/products/240-3-pin-jst-xh-2-54mm-pitch-plug-and-socket-wit/1.jpg",
    "images": [
      "/products/240-3-pin-jst-xh-2-54mm-pitch-plug-and-socket-wit/1.jpg",
      "/products/240-3-pin-jst-xh-2-54mm-pitch-plug-and-socket-wit/2.jpg",
      "/products/240-3-pin-jst-xh-2-54mm-pitch-plug-and-socket-wit/3.png",
      "/products/240-3-pin-jst-xh-2-54mm-pitch-plug-and-socket-wit/4.png"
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
    "image": "/products/241-5-pin-jst-xh-2-54mm-pitch-plug-and-socket-wit/1.jpg",
    "images": [
      "/products/241-5-pin-jst-xh-2-54mm-pitch-plug-and-socket-wit/1.jpg",
      "/products/241-5-pin-jst-xh-2-54mm-pitch-plug-and-socket-wit/2.jpg",
      "/products/241-5-pin-jst-xh-2-54mm-pitch-plug-and-socket-wit/3.png",
      "/products/241-5-pin-jst-xh-2-54mm-pitch-plug-and-socket-wit/4.jpg"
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
    "image": "/products/242-uln2003an-xblw-seven-channels-50v-500ma-dip/1.jpg",
    "images": [
      "/products/242-uln2003an-xblw-seven-channels-50v-500ma-dip/1.jpg"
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
    "image": "/products/243-5v-passive-buzzer-10-pcs/1.jpg",
    "images": [
      "/products/243-5v-passive-buzzer-10-pcs/1.jpg",
      "/products/243-5v-passive-buzzer-10-pcs/2.jpg",
      "/products/243-5v-passive-buzzer-10-pcs/3.jpg",
      "/products/243-5v-passive-buzzer-10-pcs/4.jpg"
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
    "image": "/products/244-xy302-3-pin-screw-terminal-block-connector-3-/1.jpg",
    "images": [
      "/products/244-xy302-3-pin-screw-terminal-block-connector-3-/1.jpg",
      "/products/244-xy302-3-pin-screw-terminal-block-connector-3-/2.png",
      "/products/244-xy302-3-pin-screw-terminal-block-connector-3-/3.png",
      "/products/244-xy302-3-pin-screw-terminal-block-connector-3-/4.png"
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
    "image": "/products/245-bc547-npn-dip-transistor/1.jpg",
    "images": [
      "/products/245-bc547-npn-dip-transistor/1.jpg",
      "/products/245-bc547-npn-dip-transistor/2.jpg",
      "/products/245-bc547-npn-dip-transistor/3.jpg",
      "/products/245-bc547-npn-dip-transistor/4.jpg"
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
    "image": "/products/246-5mm-green-dip-led/1.jpg",
    "images": [
      "/products/246-5mm-green-dip-led/1.jpg",
      "/products/246-5mm-green-dip-led/2.jpg",
      "/products/246-5mm-green-dip-led/3.jpg",
      "/products/246-5mm-green-dip-led/4.jpg"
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
    "image": "/products/247-rm065-102-1k-bochen-25-100mw-1k-plugin-potent/1.jpg",
    "images": [
      "/products/247-rm065-102-1k-bochen-25-100mw-1k-plugin-potent/1.jpg",
      "/products/247-rm065-102-1k-bochen-25-100mw-1k-plugin-potent/2.png",
      "/products/247-rm065-102-1k-bochen-25-100mw-1k-plugin-potent/3.png",
      "/products/247-rm065-102-1k-bochen-25-100mw-1k-plugin-potent/4.png"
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
    "image": "/products/248-rm065-103-10k-bochen-25-100mw-10k-plugin-pote/1.jpg",
    "images": [
      "/products/248-rm065-103-10k-bochen-25-100mw-10k-plugin-pote/1.jpg",
      "/products/248-rm065-103-10k-bochen-25-100mw-10k-plugin-pote/2.jpg",
      "/products/248-rm065-103-10k-bochen-25-100mw-10k-plugin-pote/3.jpg",
      "/products/248-rm065-103-10k-bochen-25-100mw-10k-plugin-pote/4.png"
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
    "image": "/products/249-lm358p-pdip-8-high-gain-operational-amplifier/1.png",
    "images": [
      "/products/249-lm358p-pdip-8-high-gain-operational-amplifier/1.png",
      "/products/249-lm358p-pdip-8-high-gain-operational-amplifier/2.jpg",
      "/products/249-lm358p-pdip-8-high-gain-operational-amplifier/3.jpg"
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
    "image": "/products/250-esp-32-cam/1.jpg",
    "images": [
      "/products/250-esp-32-cam/1.jpg",
      "/products/250-esp-32-cam/2.png",
      "/products/250-esp-32-cam/3.png",
      "/products/250-esp-32-cam/4.jpg"
    ],
    "description": "ESP32-CAM Wi-Fi and Bluetooth camera development module.",
    "specs": "Material ID: N/A\nCategory: Microcontrollers\nUnit: pcs"
  }
];

export const PRODUCTS = INITIAL_PRODUCTS;
