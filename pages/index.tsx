import type { GetServerSideProps } from 'next';
import { serverSideTranslations } from 'next-i18next/pages/serverSideTranslations';

export { default } from '@/components/Home/Home';

export const getServerSideProps: GetServerSideProps = async ({ locale }) => ({
  props: await serverSideTranslations(locale ?? 'en', [
    'common',
    'chat',
    'sidebar',
    'markdown',
    'promptbar',
    'settings',
  ]),
});
