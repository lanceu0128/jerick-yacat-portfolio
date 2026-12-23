export interface PortfolioItem {
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  href: string;
  embedSrc?: string;
  embedTitle?: string;
  note?: string;
}

const placeholderImage = "/temp-thumbnail.webp";

export const demoReelItem: PortfolioItem = {
  title: "Demo Reel (2026)",
  description: "Footage that I have recorded, edited, and color graded from the past two years.",
  imageSrc: "https://img.youtube.com/vi/hHPdft_tzBA/hqdefault.jpg",
  imageAlt: "Thumbnail for Demo Reel",
  href: "https://www.youtube.com/watch?v=hHPdft_tzBA",
  embedSrc: "https://www.youtube.com/embed/hHPdft_tzBA",
  embedTitle: "Demo Reel",
  note: "Song: Hikari by Nujabes, ft. Substantial",
};

export const videoItems: PortfolioItem[] = [
  {
    title: "My Dollar (2025)",
    description:
      "A hungry student cannot find his dollar after trying to buy a snack at the vending machine.",
    imageSrc: "https://img.youtube.com/vi/5-NMg_Ddx4I/hqdefault.jpg",
    imageAlt: "Thumbnail for My Dollar",
    href: "https://www.youtube.com/watch?v=5-NMg_Ddx4I",
    embedSrc: "https://www.youtube.com/embed/5-NMg_Ddx4I",
    embedTitle: "My Dollar",
    note: "Submitted for the UConn Fall 2025 UCTV 5x5 Challenge.",
  },
  {
    title: "Zooming into the Nostalgic Lens - How the Body Processes Memories (2025)",
    description:
      "A short scientific communication film on how the central nervous system helps with memory formation.",
    imageSrc: "https://img.youtube.com/vi/xCRZVGsrBuA/hqdefault.jpg",
    imageAlt: "Thumbnail for Zooming into the Nostalgic Lens",
    href: "https://www.youtube.com/watch?v=xCRZVGsrBuA",
    embedSrc: "https://www.youtube.com/embed/xCRZVGsrBuA",
    embedTitle: "Zooming into the Nostalgic Lens - How the Body Processes Memories",
    note: "Submitted for PNB 3120W (Public Communication of Physiology and Neurobiology) at UConn.",
  },
  // {
  //   title: "I Otama-Love You! (2021)",
  //   description: "A sentient otamatone instrument races to confess to his true love before it's too late.",
  //   imageSrc: placeholderImage,
  //   imageAlt: "Thumbnail for I Otama-Love You!",
  //   href: "https://drive.google.com/open?id=15KIFXZW8oyQPZf11SlUEqmBilv-dpH8G",
  //   embedSrc: "https://drive.google.com/file/d/15KIFXZW8oyQPZf11SlUEqmBilv-dpH8G/preview",
  //   embedTitle: "I Otama Love You | Shortened Edition.mp4",
  // },
  {
    title: "Monty Can't Sleep (2026)",
    description:
      "A scientific communication video discussing the causes and effects of insomnia, starring a monkey who cannot fall asleep on a very important night.",
    imageSrc: "https://img.youtube.com/vi/Y3HnGwFBPPc/hqdefault.jpg",
    imageAlt: "Thumbnail for Monty Can't Sleep",
    href: "https://www.youtube.com/watch?v=Y3HnGwFBPPc",
    embedSrc: "https://www.youtube.com/embed/Y3HnGwFBPPc",
    embedTitle: "Monty Can't Sleep",
  },
  {
    title: "Ocean Park 2025",
    description:
      "A montage video showcasing the sealife footage my family and I filmed at Ocean Park aquarium in the Philippines.",
    imageSrc: "./ocean-park.webp",
    imageAlt: "Thumbnail for Ocean Park 2025",
    href: "https://drive.google.com/open?id=1_1Yr_ymoEZxfv8cjNKxrAnKJ-sw6GScQ",
    embedSrc: "https://drive.google.com/file/d/1_1Yr_ymoEZxfv8cjNKxrAnKJ-sw6GScQ/preview",
    embedTitle: "Ocean Park Final Draft.mov",
    note: "Shot and edited in collaboration with my cousin, Rhandel Yacat.",
  },
];

export const writingItems: PortfolioItem[] = [
  {
    title: "Marlo and the Purple Eyes (2022)",
    description:
      "A soldier is sent on a quest to find an ancient relic, right after the end of a gruesome war.",
    imageSrc: placeholderImage,
    imageAlt: "Thumbnail for Marlo and the Purple Eyes",
    href: "https://drive.google.com/open?id=11Ks1ESzbNw9Cz3XpiZMGGYQR3Kq-IPhM",
    embedSrc: "https://drive.google.com/file/d/11Ks1ESzbNw9Cz3XpiZMGGYQR3Kq-IPhM/preview",
    embedTitle: "MARLO AND THE PURPLE EYES.pdf",
  },
  {
    title: "My Dollar (2025)",
    description:
      "A hungry student cannot find his dollar after trying to buy a snack at the vending machine.",
    imageSrc: placeholderImage,
    imageAlt: "Thumbnail for My Dollar screenplay",
    href: "https://drive.google.com/open?id=1quC8ZRhDcHbxZlB6Y1PxachQYn9uvlUl",
    embedSrc: "https://drive.google.com/file/d/1quC8ZRhDcHbxZlB6Y1PxachQYn9uvlUl/preview",
    embedTitle: "My Dollar Screenplay.pdf",
  },
  {
    title: "The Autonomic Nervous System's Response to Horror and Relaxing Content (2025)",
    description:
      "A physiological laboratory report examining participant reactions to watching videos of different genres.",
    imageSrc: placeholderImage,
    imageAlt:
      "Thumbnail for The Autonomic Nervous System's Response to Horror and Relaxing Content",
    href: "https://drive.google.com/open?id=11Q-qQvnr0GC9go_aJpzJg62unda7Q5kL",
    embedSrc: "https://drive.google.com/file/d/11Q-qQvnr0GC9go_aJpzJg62unda7Q5kL/preview",
    embedTitle: "Copy of FINAL DRAFT Jerick Yacat Lab Report PNB 2776.pdf",
    note: "Research conducted with Claire Kenny.",
  },
  // {
  //   title: "Working Under Pressure: How the Brain Helps you Focus (2025)",
  //   description: "A website article discussing an ironic relationship between the stress response and productivity.",
  //   imageSrc: placeholderImage,
  //   imageAlt: "Placeholder thumbnail for Working Under Pressure",
  //   href: "https://pnbyacatjerickblog.weebly.com/",
  //   note: "Created with Weebly. Submitted for PNB 3120W at UConn.",
  // },
  {
    title: "Don't Dive Into Irukandji Syndrome (2025)",
    description:
      "An infographic listing the potential dangers and treatment options for irukandji jellyfish stings.",
    imageSrc: placeholderImage,
    imageAlt: "Thumbnail for Don't Dive Into Irukandji Syndrome",
    href: "https://drive.google.com/open?id=1q6vYf-aCq1rxIoM3sykgU__yCGU95wEJ",
    embedSrc: "https://drive.google.com/file/d/1q6vYf-aCq1rxIoM3sykgU__yCGU95wEJ/preview",
    embedTitle: "Irukandji Syndrome (1).pdf",
    note: "Created with Canva. Submitted for PNB 3120W at UConn.",
  },
  {
    title: "Stress VS Hydration: The Importance of Drinking Water (2025)",
    description: "An infographic brochure explaining the physiology behind hydration in the body.",
    imageSrc: placeholderImage,
    imageAlt: "Thumbnail for Stress VS Hydration",
    href: "https://drive.google.com/open?id=14n5RwWNiVABhJrValF_vkMw111l4-qOK",
    embedSrc: "https://drive.google.com/file/d/14n5RwWNiVABhJrValF_vkMw111l4-qOK/preview",
    embedTitle: "Stress VS Hydration -- Jerick Yacat.pdf",
    note: "Created with Canva. Submitted for PNB 3120W at UConn.",
  },
];
