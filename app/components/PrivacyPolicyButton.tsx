"use client";

import { useRouter } from .@/i18n/navigation.;
import { useTranslations } from 'next-intl';

export default function PrivacyPolicyButton() {
  const router = useRouter();
  const t = useTranslations('Footer'); // reuse Footer namespace

  const goToPrivacyPolicy = () => {
    router.push('/privacy-policy');
  };

  return (
    <div className="mt-16 pt-8 border-t border-[#463737]">
      <button
        onClick={goToPrivacyPolicy}
        className="text-[#FDEDD6]/60 hover:text-[#FDEDD6] transition-colors text-sm"
      >
        {t('privacyPolicy')}
      </button>
    </div>
  );
}