'use client';
import { Link } from .@/i18n/navigation.;
import { useParams } from 'next/navigation';

export default function LocaleLink({ href, children, ...props }) {
  const { locale } = useParams();
  const localizedHref = `/${locale}${href}`;
  return <Link href={localizedHref} {...props}>{children}</Link>;
}
