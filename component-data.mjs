// The first sentence also appears beside the part in lessons. Keep the
// manufacturer's mechanism separate from the course's worked interpretation.
export const parts = {
  port:{
    role:'The switch port passes device data to the optic and accepts data from it.',
    inside:'A pluggable optic fits a host socket. For example, the Cisco C9300L-24T-4X has four 10G/1G SFP+ uplinks. The port determines the supported speeds and modules; the installed optic determines the fiber interface.',
    check:'A module can fit without being supported. Check that port’s compatibility and both ends’ speeds before tracing the cable. Where monitoring is supported, read TX and RX separately.'
  },
  optic:{
    role:'TX turns electrical data into light. RX turns incoming light back into an electrical signal.',
    inside:'In the FLEXOPTIX P.1396.10, a DFB laser varies its output to encode bits at a typical 1310 nm. A PIN photodiode detects the incoming changes on the other LC fiber. The module reports power in each direction.',
    check:'At 10G this model lists RX from −14.4 to +0.5 dBm. An RX of −15 dBm is below that range even if local TX is normal. Check the far TX and the incoming path. Other optics have different limits.'
  },
  fiber:{
    role:'The glass guides light. The jacket protects the strands inside.',
    inside:'Light enters the core. The surrounding glass cladding helps confine it by reflecting light back toward the core. A protective coating surrounds the glass. A single cable jacket can enclose many separate optical paths.',
    check:'The SYLEX jumper shown in the source contains 16 fibers. Light arriving on one strand confirms nothing about its neighbors. Trace the assigned return strand separately.'
  },
  lc:{
    role:'A duplex LC holds two single-fiber plugs together for the send and return paths.',
    inside:'Each plug holds one fiber in a 1.25 mm ferrule. An adapter aligns the ferrules and the latch holds the plug in place. On the US Conec ELiMENT Uniboot, the two ferrules can rotate together to reverse polarity; a window identifies the setting.',
    check:'A click confirms neither polarity nor optical power. Follow TX to the opposite RX. The reversible mechanism belongs to that connector design; do not assume every LC works that way.'
  },
  ferrule:{
    role:'The ferrule holds fiber ends in precise positions so light can cross the joint.',
    inside:'An LC ferrule holds one strand. The TMT ferrule in an MMC holds an array. As the two faces approach, guide pins register with matching holes so corresponding fibers meet across the interface.',
    check:'A particle over one core can block that channel. Debris farther out can hold the faces apart. Inspect both mating faces before blaming the ferrule for a dark strand.'
  },
  mmc:{
    role:'One MMC head aligns multiple independent fibers in a single connection.',
    inside:'US Conec uses asymmetric rails to orient the plug before the guide pins enter the ferrule holes. A separate latch retains it away from the optical face. This reduces pin impacts and debris near the fibers.',
    check:'The rails control how the plug fits. The assembly’s polarity controls which fibers meet TX and RX. Confirm the head, adapter and lane map even when the plug seats correctly.'
  },
  bundle:{
    role:'A fanout routes the fibers in one head to separate legs. It does not duplicate light.',
    inside:'The SYLEX Duralino example takes 16 parallel MMC fibers to 16 simplex LC ends. Each LC carries one strand. Its protective breakout lets the individual ends reach different connections while sharing one trunk.',
    check:'The course uses 12 duplex legs instead: 12 pairs require 24 strands. Match the leg ID to the head and its mapped port. A passing leg does not clear the other 11.'
  },
  panel:{
    role:'A rack panel holds the modules and provides a route for incoming cables.',
    inside:'The SYLEX VERTEX 1U panel has 12 module positions and dedicated cable entries. With six duplex LC adapters in each module, a full panel offers 72 duplex positions, or 144 individual fiber connections.',
    check:'Rack height identifies the panel, not the circuit. Find the module and port within it. Capacity tells you how many connections can fit, not how many are patched or working.'
  },
  lcModule:{
    role:'An LC patching module connects backbone fibers to removable extension cords.',
    inside:'The SYLEX VERTEX module groups six duplex adapters. Each adapter aligns two individual LC paths across the module, so one module can carry up to 12 fibers. The adapters pass existing light without creating a new signal.',
    check:'Trace the backbone and extension on the same adapter. This product uses LC connections; the course’s 32-port MMC cassette is a different, fictional layout.'
  },
  cas:{
    role:'In the course, each cassette port joins a rear MMC head to a front MMC connector.',
    inside:'The adapter guides the two plugs into a common orientation. Pins and holes align the ferrules inside it. Light crosses between corresponding fiber ends; the adapter neither chooses the destination nor boosts the light.',
    check:'In the fictional 32-port map, rear port 12 meets front port 12. A loop there returns light before the onward cable. Verify actual port mapping and connector genders from the installed assembly.'
  },
  splice:{
    role:'A fusion splice permanently joins two glass fibers without a removable plug.',
    inside:'The installer prepares flat ends with a precision cleave. A fusion splicer aligns the strands and uses an electric arc to melt the ends together. Light then crosses the fused glass instead of a pair of connector faces.',
    check:'Loss near a splice may come from a tight bend in the slack stored beside it. Check the tray routing and compare appropriate test wavelengths before deciding the joint needs to be remade.'
  },
  lcLoop:{
    role:'An LC loopback sends the optic’s own TX light straight back to its RX.',
    inside:'The Infinite Cables FO-LB208 connects two LC tips with a short single-mode fiber path. In a direct test it replaces the installed pair. The same optic supplies and receives the signal; the loop adds no light.',
    check:'A pass supports this local setup only. The installed fibers and far optic are outside the loop. Before testing, verify the loop type and any attenuation needed to stay within the receiver’s input limits.'
  },
  mmcLoop:{
    role:'An MMC loopback returns selected outgoing fibers to their paired receive fibers at one head.',
    inside:'The SYLEX 16F drawing shows eight return pairs. Light entering position 1 comes back on 16, and 2 pairs with 15. The product comes in male and female versions. Verify both the mating type and the pairing for your device.',
    check:'In the course, moving the loop from CAS 1 to CAS 2 adds both directions of the span between them. If only the second test fails, check that setup and the added contacts and fibers before naming a bad part.'
  },
  vfl:{
    role:'A VFL injects visible red light into an isolated fiber so you can trace its route.',
    inside:'Fluke VisiFault uses a 650 nm laser. A flashing beam helps identify a strand; steady light can reveal leakage at a tight bend or break. Its optional 1.25 mm adapter fits LC.',
    check:'Observe safely from the side; never look into a fiber end. Red light at the expected point supports visible continuity. It does not tell you how much infrared power reaches the receiver.'
  },
  power:{
    role:'A power meter measures arriving light. A loss test compares that power with a reference.',
    inside:'The Fluke SimpliFiber Pro uses an InGaAs detector calibrated for specific wavelengths. Match the wavelength to the source. The meter reports absolute power in dBm; its minimum and maximum readings can reveal fluctuations.',
    check:'With a reference of −3 dBm and a reading of −5 dBm at the same wavelength, the loss is 2 dB. The reading alone cannot locate that loss. Compare service RX separately with the installed optic’s limits.'
  },
  inspect:{
    role:'An inspection probe magnifies the connector face so you can check where the fibers meet.',
    inside:'The Fluke FI-500 uses a camera, 200× probe magnification and autofocus. A matching tip positions the probe over a plug or recessed port. Freezing the image lets you examine the center and surrounding surface.',
    check:'Isolate the connection and use the correct tip for its geometry. Check both sides. A tip for a single LC cannot show every channel of an MMC; confirm support for that specific interface.'
  },
  residue:{
    role:'Residue can obstruct a core or keep two otherwise aligned faces apart.',
    inside:'Light hitting a particle over the core can reflect toward the source instead of crossing the joint. A particle off center can introduce a gap. Mating can also press trapped grit into the glass and scratch it.',
    check:'A dark strand is not proof of dirt. Inspect both faces, use an approved cleaning method if needed and inspect again. A mark that remains needs evaluation against the applicable criteria.'
  },
  clear:{
    role:'A clean-looking face is an inspection result, not a measurement of transmitted power.',
    inside:'A suitable lint-free cleaning surface lifts contamination from the face. A used area can transfer dirt back; excess solvent can leave a film. That is why a fresh inspection matters even immediately after cleaning.',
    check:'Check the core and surrounding contact area on both ends against the applicable criteria. After reconnecting, repeat the failed test and verify service. A clear image alone cannot confirm the route or loss.'
  }
};
