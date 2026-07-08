/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface QueFemItem {
  id: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  benefits: string[];
  icon: string; // Lucide icon name
  tag: string;
}

export interface FilosofiaItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  highlight: string;
}

export interface ValorItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface ContactFormData {
  nom: string;
  empresa: string;
  email: string;
  telefon: string;
  missatge: string;
  interes: string;
}
