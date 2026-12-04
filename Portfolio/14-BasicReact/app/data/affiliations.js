const goodAffiliations = ["Jedi", "Rebellion"];

const logos = {
  Jedi: "/images/jedi.png",
  Rebellion: "/images/rebel.png",
  Sith: "/images/sith.png",
  Empire: "/images/empire.png",
};

export function isGoodAffiliation(affiliation) {
  return goodAffiliations.includes(affiliation);
}

export function getAffiliationLogo(affiliation) {
  return logos[affiliation];
}
