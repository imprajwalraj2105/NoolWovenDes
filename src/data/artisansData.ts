import { Artisan, Review } from '../types';

export const artisansData: Artisan[] = [
  {
    id: 'art-01',
    name: 'K. Ramanathan & Devi',
    cluster: 'Korvai Pit Loom Guild',
    region: 'Kanchipuram, Tamil Nadu',
    experienceYears: 34,
    specialty: '3-Shuttle Interlocking Korvai & Temple Borders',
    photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80',
    quote: 'The loom is our temple. When you hear the rhythmic click of the wooden shuttle, you are listening to three hundred years of unwritten history.',
    bio: 'Ramanathan learned the craft from his grandfather at age 12. Working with his wife Devi, they operate two ancestral pit looms in their heritage tile-roofed home, producing only 2 to 3 exquisite silk sarees per month.',
    heritageStory: 'Every motif they weave—from the mythical Yali beast to the sacred temple gopuram—is rendered from memory without computer punch cards.',
    awards: ['National Handloom Master Award (2018)', 'Tamil Nadu State Heritage Weaver Citation'],
    handloomType: 'Traditional Throw-Shuttle Pit Loom with Hand-Tied Adai Harness'
  },
  {
    id: 'art-02',
    name: 'Master Ansar Ansari',
    cluster: 'Chanderi Bunkar Federation',
    region: 'Chanderi, Madhya Pradesh',
    experienceYears: 42,
    specialty: 'Gossamer Silk Cotton & Extra-Weft Gold Boondi',
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
    quote: 'A true Chanderi saree should pass effortlessly through a ring yet shimmer like starlight in a darkened hall.',
    bio: 'Ansar leads a collective of 28 artisan families in the historic town of Chanderi. He has revived 14 lost Mughal floral bootis that were previously only preserved in museum archives.',
    heritageStory: 'His workshop uses raw organza silk warp and hand-carded cotton wefts, producing sarees so lightweight they seem to defy gravity.',
    awards: ['Sant Kabir National Award (2014)'],
    handloomType: 'Raised Fly-Shuttle Loom with Dobby Lift Mechanism'
  },
  {
    id: 'art-03',
    name: 'Subhadra Mukherjee',
    cluster: 'Fulia Tant & Jamdani Collective',
    region: 'Fulia, West Bengal',
    experienceYears: 28,
    specialty: 'UNESCO Heritage Jamdani Discontinuous Weft Motifs',
    photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
    quote: 'With Jamdani, there is no printed pattern. We paint directly into the warp threads using hand-carved horn needles.',
    bio: 'Subhadra heads an all-women cooperative in Fulia where young women are trained in geometric extra-weft filigree, providing financial independence and keeping Bengal’s finest textile tradition thriving.',
    heritageStory: 'Every single floral blossom on her sarees is hand-inserted with a miniature bamboo spool while counting the warp yarns individually.',
    awards: ['Shilp Guru Nominee', 'Bengal Craft Heritage Medal'],
    handloomType: 'Tant Wooden Frame Loom with Manual Motif Insertion'
  }
];

export const reviewsData: Review[] = [
  {
    id: 'rev-01',
    author: 'Suniti Venkat',
    location: 'Chennai & Singapore',
    rating: 5,
    date: 'February 2026',
    sareeWorn: 'Suryakanti Crimson Kanchipuram Silk',
    title: 'An heirloom that felt like wearable poetry on my daughter’s wedding',
    comment: 'The weight, the richness of the korvai zari, and the pure silk rustle are unmatched. When I opened the hand-stitched muslin wrapping, the handwritten note from the weaver Ramanathan brought tears to my eyes. NOOL is preserving true dignity in handloom.',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    verifiedBuyer: true
  },
  {
    id: 'rev-02',
    author: 'Dr. Radhika Sen',
    location: 'Kolkata',
    rating: 5,
    date: 'January 2026',
    sareeWorn: 'Mayur Deep Indigo & Copper Jamdani',
    title: 'The sheer delicacy of this Jamdani is museum-grade',
    comment: 'I wore this for an international literary summit in London and received countless compliments from global textile designers. It breathes so gracefully, and the copper zari peacocks are breathtaking in daylight.',
    avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
    verifiedBuyer: true
  },
  {
    id: 'rev-03',
    author: 'Meera Nambiar',
    location: 'Bengaluru',
    rating: 5,
    date: 'December 2025',
    sareeWorn: 'Neelambari Forest Emerald Chanderi',
    title: 'Light as a whisper, magnificent as a jewel',
    comment: 'The green is so deep and regal. Draping it took less than three minutes because the fall and pleat memory of this silk-cotton is effortlessly smooth. This is my fourth purchase from NOOL!',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    verifiedBuyer: true
  },
  {
    id: 'rev-04',
    author: 'Ananya Sharma',
    location: 'New Delhi & Mumbai',
    rating: 5,
    date: 'January 2026',
    sareeWorn: 'Mangalagiri Mustard & Maroon Nizam Border',
    title: 'The perfect companion for long board meetings and cultural evenings',
    comment: 'Pure crisp 80s count cotton that doesn’t crush into awkward wrinkles by lunchtime. The Nizam border has that distinct golden gleam that sets it apart from fast-fashion synthetic blends.',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    verifiedBuyer: true
  }
];

export const weavingStepsData = [
  {
    step: '01',
    title: 'Hand-Spinning & Sericulture',
    desc: 'Ethically sourced mulberry silk filaments and organic long-staple cotton fibers are gently hand-reeled onto wooden charkhas to preserve natural tensile strength.',
    image: 'https://images.unsplash.com/photo-1606744824163-985d376605aa?auto=format&fit=crop&w=600&q=80',
    duration: '3 - 5 Days'
  },
  {
    step: '02',
    title: 'Natural & Mineral Dyeing',
    desc: 'Yarns undergo slow artisanal vat dyeing using madder root, indigo leaf, turmeric, and pomegranate rinds, cured under open sunlit courtyards.',
    image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=600&q=80',
    duration: '2 - 4 Days'
  },
  {
    step: '03',
    title: 'Warp Setting & Reed Sizing',
    desc: 'Over 4,800 individual warp threads are stretched across a 40-meter bamboo frame, brushed with natural rice starch paste, and individually drawn through the brass reed.',
    image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=600&q=80',
    duration: '4 Days'
  },
  {
    step: '04',
    title: 'Loom Harness & Zari Interlocking',
    desc: 'The pit loom is calibrated with weighted treadles. Pure silver and gold-gilt zari spools are arranged for complex korvai interlocking borders.',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80',
    duration: '2 Days'
  },
  {
    step: '05',
    title: 'Rhythmic Handloom Weaving',
    desc: 'Click-clack of the flying shuttle: The master weaver presses the foot treadle while hand-guiding the weft pick. An heirloom saree advances just 4 to 6 inches a day.',
    image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=600&q=80',
    duration: '14 - 24 Days'
  },
  {
    step: '06',
    title: 'Finishing & Muslin Packaging',
    desc: 'Inspected under natural morning light, thread edges are hand-knotted, and each saree is lovingly folded inside a breathable pure unbleached muslin pouch with certified handloom tag.',
    image: 'https://images.unsplash.com/photo-1606744824163-985d376605aa?auto=format&fit=crop&w=600&q=80',
    duration: '1 Day'
  }
];
