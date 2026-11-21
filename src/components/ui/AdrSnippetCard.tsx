'use client';

import React, { useState } from 'react';
import { Terminal, Copy, Check, Shield } from 'lucide-react';

interface AdrSnippetCardProps {
  slug: string;
  isAr: boolean;
}

/**
 * A copyable decision template for the articles where one is genuinely
 * useful. Articles without an entry show no card — the card used to fall back
 * to an unrelated block (microservices, RabbitMQ, a "p99 < 15ms" nobody
 * measured) on every article.
 */
const ADR_BLUEPRINTS: Record<
  string,
  { code: string; titleAr: string; titleEn: string; status: string }
> = {
  'custom-vs-ready': {
    titleAr: 'قالب قرار: نظام مخصص أم حل جاهز؟ (انسخه واملأه لمشروعك)',
    titleEn: 'Decision template: custom system or ready solution? (copy and fill in)',
    status: 'TEMPLATE',
    code: `decision: build_or_configure
date: <YYYY-MM-DD>
questions:
  1_similar_to_competitors:   <yes | partly | no>   # common workflow?
  2_where_is_our_edge:        <describe the logic no product has>
  3_must_integrate_with:
    - <payment gateway / accounting / SMS / government platform>
  4_ownership_after_delivery:
    code: <we own | vendor owns, we license>
    data_export: <format and how many days>
  5_year_two:
    updates_by: <vendor | us | contracted team>
    yearly_cost_items:
      - <hosting>
      - <support agreement>
outcome: <ready solution | custom build in stages | existing market tool>
reason: <one paragraph>`,
  },
  'multi-tenant-saas': {
    titleAr: 'سجل قرار معماري (مثال): اختيار نمط عزل البيانات',
    titleEn: 'Architecture decision record (example): choosing a data-isolation pattern',
    status: 'EXAMPLE',
    code: `id: ADR-tenant-isolation
status: <proposed | accepted>
context:
  expected_customers_in_2_years: <number>
  data_location_requirements: <none | country/provider per customer>
  per_customer_restore_needed: <yes | no>
options:
  shared_db_with_tenant_id:   cheapest, one migration, needs enforced filtering
  schema_per_tenant:          stronger isolation, migrations run per schema
  deployment_per_tenant:      strongest isolation, highest operating cost
decision: <option>
enforcement:
  - tenant filter applied in one central layer
  - PostgreSQL row-level security policies (if shared_db)
  - cross-tenant read tests that must fail
  - audit log for support/admin access
  - documented per-customer export and deletion`,
  },
};

export const AdrSnippetCard: React.FC<AdrSnippetCardProps> = ({ slug, isAr }) => {
  const [copied, setCopied] = useState(false);

  const adr = ADR_BLUEPRINTS[slug];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(adr.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.error('Copy failed', err);
    }
  };

  if (!adr) return null;

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950 overflow-hidden shadow-xl text-right rtl:text-right ltr:text-left my-6">
      {/* Header bar */}
      <div className="px-4 py-3 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
          <Terminal className="w-4 h-4 text-teal-400" />
          <span className="font-semibold">{isAr ? adr.titleAr : adr.titleEn}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-mono text-slate-300 hover:text-white transition-colors cursor-pointer"
            title="Copy Blueprint"
            aria-label={
              copied ? (isAr ? 'تم النسخ!' : 'Copied!') : isAr ? 'نسخ المخطط' : 'Copy Blueprint'
            }
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">{isAr ? 'تم النسخ!' : 'Copied!'}</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>{isAr ? 'نسخ المخطط' : 'Copy YAML'}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Code Body */}
      <div
        className="p-4 overflow-x-auto text-xs font-mono text-slate-200 bg-slate-950/90 leading-relaxed text-left"
        dir="ltr"
      >
        <pre>
          <code>{adr.code}</code>
        </pre>
      </div>

      {/* Footer reassurance */}
      <div className="px-4 py-2 bg-slate-900/40 border-t border-slate-800/60 flex items-center justify-between text-[11px] font-mono text-slate-400">
        <span className="flex items-center gap-1.5">
          <Shield className="w-3.5 h-3.5 text-blue-400" />
          <span>
            {isAr
              ? 'مثال توضيحي لقرار معماري، وليس سجلاً لنظام عميل'
              : 'An illustrative example, not a record of a client system'}
          </span>
        </span>
        <span className="hidden sm:inline text-slate-400">YAML</span>
      </div>
    </div>
  );
};
export default AdrSnippetCard;
