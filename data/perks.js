export const PERKS = [

  {
    id:"gunslinger",
    name:"Gunslinger",
    category:"combat",
    ranks:[
      "+2 Guns, Pistols -1 AP",
      "+3 Guns, Pistols -1 AP",
      "+4 Guns, Pistols -2 AP"
    ],
    requirements:[{ minLevel:3, minSkills:{ guns:3 }, minSpecial:{} }]
  },

  {
    id:"ninja",
    name:"Ninja",
    category:"stealth_mobility",
    ranks:[
      "+2 Sneak. +1d6 damage from stealth (Melee/Unarmed)",
      "+3 Sneak. +2d6 damage from stealth",
      "+4 Sneak. +3d6 damage from stealth"
    ],
    requirements:[{ minLevel:1, minSkills:{ sneak:2 }, minSpecial:{ AGI:6 } }]
  },

  {
    id:"silent_running",
    name:"Silent Running",
    category:"stealth_mobility",
    ranks:[
      "Running does not penalize Sneak",
      "+2 Sneak while moving",
      "+3 Sneak while moving"
    ],
    requirements:[{ minLevel:6, minSkills:{ sneak:4 }, minSpecial:{ AGI:7 } }]
  },

  {
    id:"thief",
    name:"Thief",
    category:"stealth_mobility",
    ranks:[
      "+2 Lockpick and Steal",
      "+3 Lockpick and Steal",
      "+4 Lockpick and Steal"
    ],
    requirements:[{ minLevel:1, minSkills:{ lockpick:2 }, minSpecial:{ PER:6 } }]
  },

  {
    id:"action_boy",
    name:"Action Boy",
    category:"stealth_mobility",
    ranks:[
      "+1 AP regen",
      "+2 AP regen",
      "+3 AP regen"
    ],
    requirements:[{ minLevel:3, minSkills:{}, minSpecial:{ AGI:7 } }]
  },

  {
    id:"ghostwalker",
    name:"Ghostwalker",
    category:"stealth_mobility",
    ranks:[
      "+2 Sneak in darkness",
      "+3 Sneak in darkness",
      "+4 Sneak in darkness"
    ],
    requirements:[{ minLevel:6, minSkills:{ sneak:4 }, minSpecial:{ AGI:7 } }]
  },

  {
    id:"backstabber",
    name:"Backstabber",
    category:"stealth_mobility",
    ranks:[
      "+2x melee sneak damage",
      "+2.5x melee sneak damage",
      "+3x melee sneak damage"
    ],
    requirements:[{ minLevel:6, minSkills:{ melee:4 }, minSpecial:{ STR:6 } }]
  },

  {
    id:"tunnel_rat",
    name:"Tunnel Rat",
    category:"stealth_mobility",
    ranks:[
      "+2 Sneak and Survival underground",
      "+3 Sneak and Survival underground",
      "+4 Sneak and Survival underground"
    ],
    requirements:[{ minLevel:3, minSkills:{ survival:3 }, minSpecial:{} }]
  },

  {
    id:"chameleon_skin",
    name:"Chameleon Skin",
    category:"stealth_mobility",
    ranks:[
      "Invisible while standing still",
      "+1 round invisibility after moving",
      "+2 rounds invisibility after moving"
    ],
    requirements:[{ minLevel:10, minSkills:{ sneak:5 }, minSpecial:{ AGI:8 } }]
  }

];