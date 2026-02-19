'use client';
import { Link } from '@/i18n/navigation';
import { useParams } from 'next/navigation';
import { ComponentProps } from 'react';

export default function LocaleLink(props: ComponentProps<typeof Link>) {
  const { locale } = useParams();
  const localizedHref = `/${locale}${props.href}`;
  return <Link {...props} href={localizedHref} />;
}