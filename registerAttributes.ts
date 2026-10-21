import Egyptian from './Egyptian';
import Attribute from '@civ-clone/core-civilization/Attribute';
import { instance as attributeRegistryInstance } from '@civ-clone/core-civilization/AttributeRegistry';

Object.entries({
  people: 'Egyptian',
  nation: 'Egypt',
  colors: ['#F2E28C', '#4A148C'],
}).forEach(([name, value]: [string, any]): void =>
  attributeRegistryInstance.register(new Attribute(Egyptian, name, value))
);
