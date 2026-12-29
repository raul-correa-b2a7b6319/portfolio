import React, { ComponentPropsWithoutRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { highlight } from 'sugar-high';

type HeadingProps = ComponentPropsWithoutRef<'h1'>;
type ParagraphProps = ComponentPropsWithoutRef<'p'>;
type ListProps = ComponentPropsWithoutRef<'ul'>;
type ListItemProps = ComponentPropsWithoutRef<'li'>;
type AnchorProps = ComponentPropsWithoutRef<'a'>;
type BlockquoteProps = ComponentPropsWithoutRef<'blockquote'>;

const components = {
  h1: (props: HeadingProps) => (
    <h1
      className="font-serif text-4xl md:text-5xl font-medium tracking-tight pt-12 mb-0 text-gray-900 dark:text-zinc-50"
      {...props}
    />
  ),
  h2: (props: HeadingProps) => (
    <h2
      className="text-xs font-semibold uppercase tracking-[0.14em] text-gray-600 dark:text-zinc-400 mt-10 mb-3"
      {...props}
    />
  ),
  h3: (props: HeadingProps) => (
    <h3
      className="text-gray-800 dark:text-zinc-200 font-medium mt-8 mb-3"
      {...props}
    />
  ),
  h4: (props: HeadingProps) => <h4 className="font-medium" {...props} />,
  p: (props: ParagraphProps) => (
    <p className="text-gray-800 dark:text-zinc-300 leading-snug" {...props} />
  ),
  ol: (props: ListProps) => (
    <ol
      className="text-gray-800 dark:text-zinc-300 list-decimal pl-5 space-y-2"
      {...props}
    />
  ),
  ul: (props: ListProps) => (
    <ul
      className="text-gray-800 dark:text-zinc-300 list-disc pl-5 space-y-1"
      {...props}
    />
  ),
  li: (props: ListItemProps) => <li className="pl-1" {...props} />,
  em: (props: ComponentPropsWithoutRef<'em'>) => (
    <em className="font-medium" {...props} />
  ),
  strong: (props: ComponentPropsWithoutRef<'strong'>) => (
    <strong
      className="font-medium text-gray-900 dark:text-zinc-100"
      {...props}
    />
  ),
  a: ({ href, children, ...props }: AnchorProps) => {
    const className =
      'text-blue-600 hover:text-blue-800 dark:text-gray-400 hover:dark:text-gray-300 dark:underline dark:underline-offset-2 dark:decoration-gray-800 transition-colors duration-200';
    if (href?.startsWith('/')) {
      return (
        <Link href={href} className={className} {...props}>
          {children}
        </Link>
      );
    }
    if (href?.startsWith('#')) {
      return (
        <a href={href} className={className} {...props}>
          {children}
        </a>
      );
    }
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        {...props}
      >
        {children}
      </a>
    );
  },
  code: ({ children, ...props }: ComponentPropsWithoutRef<'code'>) => {
    const codeHTML = highlight(children as string);
    return <code dangerouslySetInnerHTML={{ __html: codeHTML }} {...props} />;
  },
  Table: ({ data }: { data: { headers: string[]; rows: string[][] } }) => (
    <table>
      <thead>
        <tr>
          {data.headers.map((header, index) => (
            <th key={index}>{header}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.rows.map((row, index) => (
          <tr key={index}>
            {row.map((cell, cellIndex) => (
              <td key={cellIndex}>{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  ),
  blockquote: (props: BlockquoteProps) => (
    <blockquote
      className="ml-[0.075em] border-l-3 border-gray-300 pl-4 text-gray-700 dark:border-zinc-600 dark:text-zinc-300"
      {...props}
    />
  ),
  Role: ({
    title,
    href,
    role,
    dates,
    children
  }: {
    title: string;
    href?: string;
    role: string;
    dates: string;
    children: React.ReactNode;
  }) => (
    <div className="mt-6 first:mt-0">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3">
        <h3 className="text-gray-900 dark:text-zinc-100 font-medium">
          {href ? (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 underline decoration-blue-300 dark:decoration-blue-400/50 underline-offset-2 hover:text-blue-700 dark:hover:text-blue-300 transition-colors duration-200"
            >
              {title}
            </a>
          ) : (
            title
          )}
          <span className="font-normal text-gray-500 dark:text-zinc-400">
            {' '}
            — {role}
          </span>
        </h3>
        <span className="text-sm text-gray-600 dark:text-zinc-400 tabular-nums whitespace-nowrap">
          {dates}
        </span>
      </div>
      <div className="mt-1 leading-snug [&_p]:m-0 [&_p]:text-gray-600 dark:[&_p]:text-zinc-400 [&_p+p]:mt-3">
        {children}
      </div>
    </div>
  ),
  Project: ({ name, children }: { name: string; children: React.ReactNode }) => (
    <div className="mt-5 first:mt-0">
      <div className="text-xs font-semibold uppercase tracking-[0.1em] text-gray-600 dark:text-zinc-400 mb-1">
        {name}
      </div>
      {children}
    </div>
  ),
  Header: ({ name, photo }: { name: string; photo: string }) => (
    <div className="pt-12">
      <div className="flex items-center gap-5">
        <Image
          src={photo}
          alt={name}
          width={96}
          height={96}
          priority
          className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover ring-1 ring-black/5 dark:ring-white/10 shrink-0"
        />
        <h1 className="font-serif text-4xl md:text-5xl font-medium tracking-tight text-gray-900 dark:text-zinc-50">
          {name}
        </h1>
      </div>
      <div className="mt-4 flex justify-center gap-4 tracking-tight">
        {[
          { name: 'email', url: 'mailto:rcorrea2024@gmail.com' },
          { name: 'linkedin', url: 'https://linkedin.com/in/raul-correa7/' },
          { name: 'github', url: 'https://github.com/raul-correa-b2a7b6319' }
        ].map((link) => (
          <a
            key={link.name}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-gray-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200"
          >
            {link.name}
          </a>
        ))}
      </div>
    </div>
  ),
  Lede: ({ children }: { children: React.ReactNode }) => (
    <div className="[&_p]:m-0 [&_p]:text-lg [&_p]:md:text-xl [&_p]:leading-snug [&_p]:text-gray-700 dark:[&_p]:text-zinc-300">
      {children}
    </div>
  )
};

declare global {
  type MDXProvidedComponents = typeof components;
}

export function useMDXComponents(): MDXProvidedComponents {
  return components;
}
