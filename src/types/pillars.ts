import { PillarType } from './api';

export interface PillarConfig {
  type: PillarType;
  name: string;
  icon: string;
  color: string;
  route: string;
  label: string;
}
