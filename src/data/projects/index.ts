import { rodriPlanejados } from "./rodriplanejados";
import { gerenciador } from "./gerenciador";
import { organizador } from "./organizador-cli";

export const projects = [rodriPlanejados, gerenciador, organizador] as const;
