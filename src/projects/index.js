import DiscBrake from "./discBrake/DiscBrake";
import discBrake from "./discBrake/project";
import DiscBrakeCae from "./discBrakeCae/DiscBrakeCae";
import discBrakeCae from "./discBrakeCae/project";
import Cmm from "./cmm/Cmm";
import cmm from "./cmm/project";
import Geneva from "./geneva/Geneva";
import geneva from "./geneva/project";
import Drs from "./drs/Drs";
import drs from "./drs/project";
import Truck from "./truck/Truck";
import truck from "./truck/project";
import ShockAbsorber from "./shockAbsorber/ShockAbsorber";
import shockAbsorber from "./shockAbsorber/project";
import DWSS from "./DWSS/DWSS";
import dwss from "./DWSS/project";

const projects = [
  { ...discBrake, component: DiscBrake },
  { ...discBrakeCae, component: DiscBrakeCae },
  { ...cmm, component: Cmm },
  { ...geneva, component: Geneva },
  { ...shockAbsorber, component: ShockAbsorber },
  { ...truck, component: Truck },
  { ...drs, component: Drs },
  { ...dwss, component: DWSS },
];

export default projects;