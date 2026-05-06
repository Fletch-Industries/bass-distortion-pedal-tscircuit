const R_AXIAL = "axial_p10.16mm_id0.8mm_od1.6mm"
const D_AXIAL = "axial_p7.62mm_id0.8mm_od1.5mm"
const FILM_CAP = "axial_p5.08mm_id0.8mm_od1.6mm"
const ELECTRO_CAP = "axial_p2.54mm_id0.7mm_od1.4mm"
const DIP8 = "dip8_w7.62mm_p2.54mm_id1mm_od1.7mm"
const PINROW2 = "pinrow2"
const PINROW3 = "pinrow3"
const PINROW9 = "pinrow9"

export default () => (
  <board width="93mm" height="55mm" autorouter="auto-local" autorouterEffortLevel="10x">
    <chip
      name="U1_TL072"
      manufacturerPartNumber="TL072"
      footprint={DIP8}
      pcbX={-4}
      pcbY={2}
      pinLabels={{
        pin1: "OUT_A",
        pin2: "IN_NEG_A",
        pin3: "IN_POS_A",
        pin4: "V_NEG",
        pin5: "IN_POS_B",
        pin6: "IN_NEG_B",
        pin7: "OUT_B",
        pin8: "V_POS",
      }}
      connections={{
        pin1: "net.OPAMP_OUT",
        pin2: "net.OPAMP_IN_NEG",
        pin3: "net.INPUT_BIASED",
        pin4: "net.GND",
        pin5: "net.VREF",
        pin6: "net.UNUSED_BUFFER_B",
        pin7: "net.UNUSED_BUFFER_B",
        pin8: "net.VCC",
      }}
    />

    <connector
      name="J_POWER"
      manufacturerPartNumber="9V battery snap pads"
      footprint={PINROW2}
      pcbX={-40}
      pcbY={21}
      pinLabels={{ pin1: "V_POS", pin2: "GND" }}
      connections={{ pin1: "net.VCC", pin2: "net.GND" }}
    />
    <capacitor
      name="C1_PSU_BULK_100UF"
      capacitance="100uF"
      voltageRating="50V"
      polarized
      footprint={ELECTRO_CAP}
      pcbX={-30}
      pcbY={21}
      connections={{ pos: "net.VCC", neg: "net.GND" }}
    />
    <capacitor
      name="C3_PSU_BYPASS_100NF"
      capacitance="100nF"
      voltageRating="100V"
      footprint={FILM_CAP}
      pcbX={-20}
      pcbY={21}
      connections={{ pin1: "net.VCC", pin2: "net.GND" }}
    />

    <resistor
      name="R1_VREF_TOP_10K"
      resistance="10k"
      tolerance="0.1%"
      powerRating="1/4W"
      footprint={R_AXIAL}
      pcbX={-10}
      pcbY={21}
      connections={{ pin1: "net.VCC", pin2: "net.VREF" }}
    />
    <resistor
      name="R2_VREF_BOTTOM_10K"
      resistance="10k"
      tolerance="0.1%"
      powerRating="1/4W"
      footprint={R_AXIAL}
      pcbX={3}
      pcbY={21}
      connections={{ pin1: "net.VREF", pin2: "net.GND" }}
    />
    <capacitor
      name="C2_VREF_FILTER_10UF"
      capacitance="10uF"
      voltageRating="50V"
      polarized
      footprint={ELECTRO_CAP}
      pcbX={14}
      pcbY={21}
      connections={{ pos: "net.VREF", neg: "net.GND" }}
    />

    <connector
      name="J_IN_MONO_JACK"
      manufacturerPartNumber="6.35mm mono chassis jack"
      footprint={PINROW2}
      pcbX={-40}
      pcbY={-20}
      pinLabels={{ pin1: "TIP", pin2: "SLEEVE" }}
      connections={{ pin1: "net.JACK_INPUT_TIP", pin2: "net.GND" }}
    />
    <connector
      name="J_OUT_MONO_JACK"
      manufacturerPartNumber="6.35mm mono chassis jack"
      footprint={PINROW2}
      pcbX={40}
      pcbY={-20}
      pinLabels={{ pin1: "TIP", pin2: "SLEEVE" }}
      connections={{ pin1: "net.JACK_OUTPUT_TIP", pin2: "net.GND" }}
    />
    <chip
      name="SW1_3PDT_TRUE_BYPASS"
      manufacturerPartNumber="3PDT compact stomp switch ON-ON latching PCB"
      footprint={PINROW9}
      pcbX={0}
      pcbY={-21}
      pinLabels={{
        pin1: "FX_IN",
        pin2: "IN_COMMON",
        pin3: "BYPASS_A",
        pin4: "FX_OUT",
        pin5: "OUT_COMMON",
        pin6: "BYPASS_B",
        pin7: "LED_GND_ON",
        pin8: "LED_CATHODE",
        pin9: "LED_OFF",
      }}
      connections={{
        pin1: "net.FX_INPUT",
        pin2: "net.JACK_INPUT_TIP",
        pin3: "net.BYPASS_LINK",
        pin4: "net.FX_OUTPUT",
        pin5: "net.JACK_OUTPUT_TIP",
        pin6: "net.BYPASS_LINK",
        pin7: "net.GND",
        pin8: "net.LED_CATHODE",
      }}
    />

    <capacitor
      name="C4_INPUT_COUPLING_220NF"
      capacitance="220nF"
      voltageRating="100V"
      footprint={FILM_CAP}
      pcbX={-31}
      pcbY={-7}
      connections={{ pin1: "net.FX_INPUT", pin2: "net.INPUT_BIASED" }}
    />
    <resistor
      name="R3_INPUT_BIAS_1M"
      resistance="1M"
      footprint={R_AXIAL}
      pcbX={-19}
      pcbY={-7}
      connections={{ pin1: "net.INPUT_BIASED", pin2: "net.VREF" }}
    />

    <resistor
      name="R4_GAIN_FLOOR_10K"
      resistance="10k"
      tolerance="0.1%"
      powerRating="1/4W"
      footprint={R_AXIAL}
      pcbX={-26}
      pcbY={8}
      connections={{ pin1: "net.OPAMP_IN_NEG", pin2: "net.GAIN_BASS_NODE" }}
    />
    <capacitor
      name="C5_GAIN_BASS_100NF"
      capacitance="100nF"
      voltageRating="100V"
      footprint={FILM_CAP}
      pcbX={-36}
      pcbY={8}
      connections={{ pin1: "net.GAIN_BASS_NODE", pin2: "net.VREF" }}
    />
    <potentiometer
      name="RV1_GAIN_500K_LINEAR"
      maxResistance="500k"
      pinVariant="three_pin"
      footprint={PINROW3}
      pcbX={14}
      pcbY={12}
      connections={{
        pin1: "net.OPAMP_IN_NEG",
        pin2: "net.OPAMP_IN_NEG",
        pin3: "net.OPAMP_OUT",
      }}
    />
    <capacitor
      name="C7_HF_ROLLOFF_62PF"
      capacitance="62pF"
      voltageRating="50V"
      footprint={FILM_CAP}
      pcbX={2}
      pcbY={9}
      connections={{ pin1: "net.OPAMP_OUT", pin2: "net.OPAMP_IN_NEG" }}
    />
    <diode
      name="D1_SOFT_CLIP_1N4148"
      footprint={D_AXIAL}
      pcbX={-6}
      pcbY={-8}
      connections={{ anode: "net.OPAMP_OUT", cathode: "net.OPAMP_IN_NEG" }}
    />
    <diode
      name="D2_SOFT_CLIP_1N4148"
      footprint={D_AXIAL}
      pcbX={4.5}
      pcbY={-8}
      connections={{ anode: "net.OPAMP_IN_NEG", cathode: "net.OPAMP_OUT" }}
    />

    <capacitor
      name="C6_OUTPUT_COUPLING_100NF"
      capacitance="100nF"
      voltageRating="100V"
      footprint={FILM_CAP}
      pcbX={15}
      pcbY={-8}
      connections={{ pin1: "net.OPAMP_OUT", pin2: "net.VOL_INPUT" }}
    />
    <potentiometer
      name="RV3_VOLUME_100K_LINEAR"
      maxResistance="100k"
      pinVariant="three_pin"
      footprint={PINROW3}
      pcbX={30}
      pcbY={-13}
      connections={{
        pin1: "net.GND",
        pin2: "net.FX_OUTPUT",
        pin3: "net.VOL_INPUT",
      }}
    />

    <resistor
      name="R5_LED_LIMIT_10K"
      resistance="10k"
      tolerance="0.1%"
      powerRating="1/4W"
      footprint={R_AXIAL}
      pcbX={-38}
      pcbY={-14}
      connections={{ pin1: "net.VCC", pin2: "net.LED_ANODE" }}
    />
    <led
      name="LED1_EFFECT_ON"
      color="red"
      footprint={D_AXIAL}
      pcbX={-26.5}
      pcbY={-14}
      connections={{ anode: "net.LED_ANODE", cathode: "net.LED_CATHODE" }}
    />

    <pcbnotetext
      text="Simple op-amp distortion - 500K Drive, 100K Volume, 1N4148 soft clip in feedback"
      pcbX={0}
      pcbY={26}
      anchorAlignment="center"
      fontSize="1.2mm"
    />
    <pcbnotetext
      text="3PDT lugs: 1 FX in, 2 input jack, 3/6 bypass, 4 FX out, 5 output jack, 7 GND, 8 LED-"
      pcbX={0}
      pcbY={-26}
      anchorAlignment="center"
      fontSize="1.2mm"
    />
  </board>
)
