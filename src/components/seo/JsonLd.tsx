import React from 'react';
import { VSS_CREATOR, VSS_VERSIONS } from '@/lib/vss-data';

export function JsonLd() {
 const latestVersion = VSS_VERSIONS[0];

 const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
 name: VSS_CREATOR.name,
 alternateName: ['Sai Siddharth', VSS_CREATOR.handle],
 jobTitle: VSS_CREATOR.role,
 description: VSS_CREATOR.bio,
 url: 'https://learn-vss.vercel.app/creator',
 image: 'https://learn-vss.vercel.app/sai-siddharth.jpg',
 mainEntityOfPage: 'https://learn-vss.vercel.app/creator',
 sameAs: [
 VSS_CREATOR.githubUrl,
 VSS_CREATOR.repoUrl,
 VSS_CREATOR.linkedinUrl,
 VSS_CREATOR.vscodeExtUrl,
 ],
  };

 const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
 name: 'VSS Programming Language',
 alternateName: 'Very Simple Syntax',
 softwareVersion: latestVersion.version,
 applicationCategory: 'DeveloperApplication',
 operatingSystem: 'Windows, Linux, macOS',
 author: {
      '@type': 'Person',
 name: VSS_CREATOR.name,
 url: 'https://learn-vss.vercel.app/creator',
    },
 description:
      'High-performance C11 compiler & bytecode VM programming language with English-like syntax, ARC memory management, comprehensions, DataFrames, Autograd, and OS worker threads.',
 url: 'https://learn-vss.vercel.app',
 downloadUrl: 'https://learn-vss.vercel.app/install',
 license: 'https://opensource.org/licenses/MIT',
  };

 const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
 name: 'VSS Programming Language',
 url: 'https://learn-vss.vercel.app',
 description:
      'Official documentation, interactive playground, and academy for VSS Programming Language created by Vooka Sai Siddharth.',
 publisher: {
      '@type': 'Person',
 name: VSS_CREATOR.name,
    },
  };

 return (
    <>
      <script
 type="application/ld+json"
 dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
 type="application/ld+json"
 dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <script
 type="application/ld+json"
 dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  );
}
