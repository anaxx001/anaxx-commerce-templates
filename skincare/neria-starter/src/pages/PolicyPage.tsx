import { Link, useParams } from 'react-router-dom';
import type { ReactElement } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { usePageMeta } from '../hooks/usePageMeta';
import { brand, contact } from '../config/brand';

type PolicyContent = {
  title: string;
  description: string;
  body: ReactElement;
};

function DeliveryReturns() {
  return (
    <div className="policy-content">
      <h2>Order confirmation</h2>
      <p>
        All orders placed through {brand.name} are confirmed manually via WhatsApp. After you submit your order, our team will confirm product availability, delivery options, delivery fees, and your final total before your order is processed.
      </p>
      <h2>Delivery</h2>
      <p>
        Delivery options and timelines vary based on your location and the items in your order. Delivery fees (if applicable) are confirmed during WhatsApp order confirmation. We’ll always agree on delivery details with you before finalising your order.
      </p>
      <ul>
        <li>Delivery availability and fees are confirmed on WhatsApp.</li>
        <li>Delivery timelines depend on your location and will be communicated during confirmation.</li>
        <li>Please ensure your delivery information is accurate when placing your order.</li>
      </ul>
      <h2>Returns & exchanges</h2>
      <p>
        We want you to feel confident about your purchase. If there is an issue with your order (for example, a damaged or incorrect item), please contact us via WhatsApp or email within 48 hours of receiving your order so we can assist you.
      </p>
      <p>
        For hygiene and safety reasons, opened or used skincare products may not be eligible for return unless they arrived damaged or incorrect. Eligibility for returns or exchanges is handled on a case-by-case basis.
      </p>
      <h2>Questions</h2>
      <p>
        For any delivery or order questions, contact us at <a href={`mailto:${contact.email}`}>{contact.email}</a> or via <a href={`https://wa.me/${contact.whatsappNumber.replace(/[^0-9]/g, '')}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>.
      </p>
      <div className="policy-note">
        <strong>Note:</strong> This is a template policy for the {brand.name} Starter storefront. Please review and update it to reflect your actual business policies before going live.
      </div>
    </div>
  );
}

function PrivacyPolicy() {
  return (
    <div className="policy-content">
      <h2>Overview</h2>
      <p>
        {brand.name} respects your privacy. This page explains, in simple terms, how information may be handled when you use this website.
      </p>
      <h2>Information you share</h2>
      <p>
        When you place an order, you may choose to share details such as your name, phone number, email address, delivery address, and order notes. This information is used to prepare your WhatsApp order message and to help us fulfil your order.
      </p>
      <h2>WhatsApp orders</h2>
      <p>
        When you click “Place Order via WhatsApp”, your order details are included in a message that opens in WhatsApp. Your use of WhatsApp is also subject to WhatsApp’s own terms and privacy practices.
      </p>
      <h2>Newsletter</h2>
      <p>
        If you use the newsletter subscription option on this site, your email app may open a pre-filled message addressed to {brand.name}. This starter storefront does not automatically store newsletter subscriptions in a database unless you connect a newsletter service.
      </p>
      <h2>Cookies & analytics</h2>
      <p>
        This starter storefront does not include third-party analytics or advertising trackers by default. If you add analytics, advertising, or other third-party tools in the future, update this policy accordingly.
      </p>
      <h2>Contact</h2>
      <p>
        For privacy-related questions, contact us at <a href={`mailto:${contact.email}`}>{contact.email}</a>.
      </p>
      <div className="policy-note">
        <strong>Note:</strong> This is a template policy for the {brand.name} Starter storefront. Please review and update it with your full business privacy practices before going live.
      </div>
    </div>
  );
}

function Terms() {
  return (
    <div className="policy-content">
      <h2>General</h2>
      <p>
        By using this website, you agree to use it for lawful, personal shopping purposes. Product information on this site is provided for general shopping guidance and cosmetic use information only.
      </p>
      <h2>Products & information</h2>
      <p>
        We aim to present product information clearly and accurately. However, product details such as availability, pricing, packaging, and ingredients may change. Please confirm any important details with us via WhatsApp before completing your order.
      </p>
      <p>
        Product descriptions on this site describe intended cosmetic benefits and general usage guidance. They are not medical advice and should not be treated as a substitute for professional advice.
      </p>
      <h2>Orders</h2>
      <p>
        Orders are placed via WhatsApp and are confirmed manually. An order is only confirmed once our team has reviewed availability, delivery details, and the final total with you.
      </p>
      <h2>Pricing</h2>
      <p>
        All prices are listed in Nigerian Naira (NGN) unless stated otherwise. Delivery fees, where applicable, are confirmed separately during order confirmation.
      </p>
      <h2>Contact</h2>
      <p>
        For questions about these terms, contact <a href={`mailto:${contact.email}`}>{contact.email}</a>.
      </p>
      <div className="policy-note">
        <strong>Note:</strong> This is a template policy for the {brand.name} Starter storefront. Please review and update it with your full business terms before going live.
      </div>
    </div>
  );
}

const policies: Record<string, PolicyContent> = {
  'delivery-returns': {
    title: 'Delivery & Returns',
    description: `Delivery and returns information for ${brand.name}. Orders are confirmed manually via WhatsApp.`,
    body: <DeliveryReturns />,
  },
  privacy: {
    title: 'Privacy Policy',
    description: `Learn how ${brand.name} handles information shared through this storefront.`,
    body: <PrivacyPolicy />,
  },
  terms: {
    title: 'Terms & Conditions',
    description: `Terms and conditions for using the ${brand.name} storefront.`,
    body: <Terms />,
  },
};

export default function PolicyPage() {
  const { slug } = useParams<{ slug: string }>();
  const policy = slug ? policies[slug] : undefined;

  usePageMeta({
    title: policy ? policy.title : 'Page not found',
    description: policy?.description || 'Policy page not found.',
    canonicalPath: `/policies/${slug || ''}`,
  });
  useScrollReveal([slug]);

  if (!policy) {
    return (
      <div className="shop-layout">
        <div className="container">
          <div className="no-results">
            <h1 className="no-results__title">Page not found</h1>
            <p className="no-results__text">The page you’re looking for doesn’t exist.</p>
            <Link to="/" className="btn btn--primary">Go home</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumb__sep" aria-hidden="true">/</span>
            <span aria-current="page">{policy.title}</span>
          </nav>
          <p className="eyebrow page-hero__eyebrow">Information</p>
          <h1 className="page-hero__title">{policy.title}</h1>
        </div>
      </div>
      <div className="policy-layout">
        <div className="container">
          {policy.body}
        </div>
      </div>
    </>
  );
}
