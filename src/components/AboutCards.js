import React from 'react';

import stLouis from '../img/stlouis.png';
import mcNicholas from '../img/mcnick.png';
import clermont from '../img/clermont.png';
import threeDeuceFive from '../img/3d5.png';
import midOhioMarine from '../img/midohiomarine.png';
import operationSecondChance from '../img/operation2ndchance.png';
import limaCompany from '../img/lima.png';
import foldsOfHonor from '../img/foldsofhonor.png';
import flightDeckVets from '../img/flightdeckvets.png';
import honorFlight from '../img/honorflight.png';
import cherrybend from '../img/cherrybend.png';
import taps from '../img/taps.png';
import alwaysBrothers from '../img/always.png';
import veteranKinnection from '../img/kinnection.png';
// import allTheIngredients from '../img/ATIlogo.png';

import LogoGrid from './LogoGrid';

export const partners = [
  { src: stLouis, name: 'St. Louis School' },
  { src: mcNicholas, name: 'Archbishop McNicholas High School' },
  { src: clermont, name: 'Clermont Northeastern Schools' },
  { src: threeDeuceFive, name: 'The Three-Deuce-Five Marine Foundation' },
  { src: midOhioMarine, name: 'The Mid-Ohio Marine Foundation' },
  { src: operationSecondChance, name: 'Operation Second Chance' },
  { src: limaCompany, name: 'The Lima Company Memorial' },
  { src: foldsOfHonor, name: 'Folds of Honor' },
  { src: flightDeckVets, name: 'Flight Deck Veterans Group' },
  { src: honorFlight, name: 'Honor Flight Program' },
  { src: cherrybend, name: 'Operation Cherrybend' },
  { src: taps, name: 'T.A.P.S.' },
  { src: alwaysBrothers, name: 'Always Brothers' },
  { src: veteranKinnection, name: 'Veteran Kinnection' },
  // { src: allTheIngredients, name: 'All The Ingredients' },
];

const AboutCards = () => (
  <LogoGrid logos={partners} showNames label="Organizations we support" />
);

export default AboutCards;
