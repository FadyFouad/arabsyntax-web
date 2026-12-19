import { setRequestLocale } from 'next-intl/server';
import { getTranslations } from 'next-intl/server';
import { Metadata } from 'next';
import { connection } from 'next/server';
import { siteConfig } from '@/lib/siteConfig';
import { Container } from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import ContactForm from '@/components/forms/ContactForm';
import FAQ from '@/components/sections/FAQ';
import { SocialLinks } from '@/components/layout/SocialLinks';

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'support' });
  const baseUrl = siteConfig.url;

  return {
    title: t('title'),
    description: t('description'),
    openGraph: {
      title: t('title'),
      description: t('description'),
      siteName: locale === 'ar' ? siteConfig.name.ar : siteConfig.name.en,
      url: locale === 'ar' ? `${siteConfig.url}/support` : `${siteConfig.url}/en/support`,
      locale: locale === 'ar' ? 'ar_AR' : 'en_US',
      type: 'website',
      images: [{ url: `${siteConfig.url}/og/og-image.png`, width: 1200, height: 630 }],
    },
    alternates: {
      canonical: locale === 'ar' ? `${baseUrl}/support` : `${baseUrl}/en/support`,
      languages: {
        ar: `${baseUrl}/support`,
        en: `${baseUrl}/en/support`,
        'x-default': `${baseUrl}/support`,
      },
    },
  };
}

export default async function SupportPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  await connection();
  const t = await getTranslations('support');
  const supportEmail = siteConfig.supportEmail;

  return (
    <div className="py-16 lg:py-24">
      <Container className="max-w-3xl mb-24">
        <SectionHeading
          heading={t('title')}
          subtitle={t('description')}
          className="text-center"
        />
        <p className="text-center text-text-muted mb-12">{t('responseTime')}</p>
        
        <div className="bg-surface p-6 md:p-8 rounded-2xl border border-border shadow-sm">
          <ContactForm />
        </div>

        <div className="mt-8 text-center text-text-muted">
          <span>{t('directEmail.label')} </span>
          <a href={`mailto:${supportEmail}`} className="text-primary underline hover:text-primary-hover transition-colors font-medium">
            {supportEmail}
          </a>
        </div>

        <div className="mt-10 flex flex-col items-center gap-4">
          <h2 className="font-bold text-text text-lg">{t('social.heading')}</h2>
          <SocialLinks label={t('social.heading')} />
        </div>
      </Container>
      
      <div id="faq">
        <FAQ />
      </div>
    </div>
  );
}
