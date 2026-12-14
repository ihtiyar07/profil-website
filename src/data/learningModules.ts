import type { CollectionEntry } from 'astro:content';
import { getPostSlug } from './slugUtils';

export interface LearningStageDefinition {
  id: string;
  step: string;
  title: string;
  description: string;
  entryHref: string;
  entryLabel: string;
  slugs: string[];
}

export const LEARNING_STAGES: LearningStageDefinition[] = [
  {
    id: 'architecture',
    step: '01',
    title: 'Mimari & Süreç Modeli',
    description: 'Postmaster ve process-per-connection modeli, shared_buffers, 8KB data page anatomisi, sorgu işleme hattı ve iç kilit hiyerarşisi.',
    entryHref: '/posts/postgresql-mimarisi-ve-calisma-prensipleri',
    entryLabel: 'Mimari Genel Bakış',
    slugs: [
      'postgresql-mimarisi-ve-calisma-prensipleri',
      'postgresql-arka-plan-surecleri',
      'postgresql-bellek-yonetimi',
      'postgresql-sorgu-yasam-dongusu',
      'postgresql-cluster-oid-ve-pgdata',
      'postgresql-data-page-ve-tuple',
      'postgresql-ic-kilitler-ve-wait-events',
    ],
  },
  {
    id: 'setup-config',
    step: '02',
    title: 'Kurulum & Konfigürasyon',
    description: 'PGDG, initdb, data checksums, systemd/disk yerleşimi, pg_hba.conf, parametre bağlamları (SIGHUP vs restart) ve tuning metodolojisi.',
    entryHref: '/posts/postgresql-kurulum-ve-servis-yonetimi',
    entryLabel: 'Kurulum & Konfigürasyon',
    slugs: [
      'postgresql-kurulum-ve-servis-yonetimi',
      'postgresql-kurulum-yontemleri-ve-initdb',
      'postgresql-servis-yonetimi-ve-disk-yerlesimi',
      'postgresql-multi-instance-pgwrapper-ve-collation',
      'postgresql-konfigurasyon-ve-parametre-yonetimi',
      'postgresql-konfigurasyon-dosyalari-ve-hba',
      'postgresql-parametre-baglamlari-ve-hiyerarsi',
      'postgresql-parametre-gruplari-ve-tuning',
    ],
  },
  {
    id: 'wal-recovery',
    step: '03',
    title: 'WAL & Crash Recovery',
    description: 'LSN kavramı, checkpoint döngüsü, fsync ve full_page_writes veri güvenliği, REDO fazı, WAL birikmesi teşhisi ve pg_waldump.',
    entryHref: '/posts/postgresql-wal-ve-checkpoint-mimarisi',
    entryLabel: 'WAL & Checkpoint',
    slugs: [
      'postgresql-wal-ve-checkpoint-mimarisi',
      'postgresql-crash-recovery-ve-wal-yonetimi',
      'postgresql-mvcc-ve-wal',
    ],
  },
  {
    id: 'mvcc-vacuum',
    step: '04',
    title: 'MVCC & Vacuum Mimarisi',
    description: 'xmin/xmax tuple görünürlüğü, izolasyon seviyeleri ve SSI, autovacuum tuning, pgstattuple bloat analizi ve XID wraparound kurtarma.',
    entryHref: '/posts/postgresql-mvcc-transaction-ve-vacuum',
    entryLabel: 'MVCC & Vacuum Serisi',
    slugs: [
      'postgresql-mvcc-transaction-ve-vacuum',
      'postgresql-mvcc-ve-tuple-gorunurlugu',
      'postgresql-transaction-izolasyon-seviyeleri-ve-ssi',
      'postgresql-autovacuum-tuning-ve-bloat-yonetimi',
      'postgresql-transaction-wraparound-ve-freeze',
      'postgresql-autovacuum-engelleyicileri-ve-multixact',
    ],
  },
  {
    id: 'locks-concurrency',
    step: '05',
    title: 'Kilitler & Eşzamanlılık',
    description: 'Table ve row-level lock modları, pg_blocking_pids teşhisi, deadlock ve timeout yönetimi, advisory kilitler ve zero-downtime DDL.',
    entryHref: '/posts/postgresql-kilit-mekanizmalari-ve-eszamanlilik',
    entryLabel: 'Kilitler Serisi',
    slugs: [
      'postgresql-kilit-mekanizmalari-ve-eszamanlilik',
      'postgresql-table-ve-row-lock-modlari',
      'postgresql-lock-ve-blocking-analizi',
      'postgresql-deadlock-ve-timeout-yonetimi',
      'postgresql-advisory-kilitler-ve-lab',
      'postgresql-zero-downtime-ddl-rehberi',
    ],
  },
  {
    id: 'indexes',
    step: '06',
    title: "Index'ler & Erişim Yolları",
    description: 'B-Tree iç yapısı ve text_pattern_ops, Partial/INCLUDE/Expression indeksler, GIN/GiST/BRIN/Hash seçimi, duplicate tespiti, CONCURRENTLY ve amcheck.',
    entryHref: '/posts/postgresql-index-mimarisi-ve-turleri',
    entryLabel: 'Index Mimarisi',
    slugs: [
      'postgresql-index-mimarisi-ve-turleri',
      'postgresql-btree-ic-yapisi-ve-sorgu-desenleri',
      'postgresql-partial-covering-ve-expression-indexler',
      'postgresql-gin-gist-brin-ve-hash-indexler',
      'postgresql-index-kullanim-analizi-ve-duplicate-tespiti',
      'postgresql-concurrently-index-bloat-ve-amcheck',
      'postgresql-index-ve-constraint-iliskisi',
    ],
  },
  {
    id: 'query-planner',
    step: '07',
    title: 'Query Planner & Performans',
    description: 'EXPLAIN BUFFERS okuma, BitmapAnd/Join algoritmaları, Extended Statistics, JIT/CTE, Prepared Statement Plan Cache ve auto_explain teşhisi.',
    entryHref: '/posts/postgresql-query-planner-ve-performans-analizi',
    entryLabel: 'Query Planner',
    slugs: [
      'postgresql-query-planner-ve-performans-analizi',
      'postgresql-explain-analyze-ve-buffers-rehberi',
      'postgresql-scan-tipleri-ve-join-algoritmalari',
      'postgresql-istatistikler-ve-extended-statistics',
      'postgresql-planner-maliyet-parallel-jit-ve-cte',
      'postgresql-prepared-statements-ve-plan-cache',
      'postgresql-production-performans-analizi-ve-regresyon',
    ],
  },
  {
    id: 'data-modeling',
    step: '08',
    title: 'Veri Modelleme & DBA SQL',
    description: 'Veri tipleri (PG18 uuidv7, timestamptz, numeric), Constraint/FK/Migration kilitleri, JSONB/Range EXCLUDE, Declarative Partitioning ve postgres_fdw.',
    entryHref: '/posts/postgresql-veri-modelleme-ve-dba-sql',
    entryLabel: 'Veri Modelleme',
    slugs: [
      'postgresql-veri-modelleme-ve-dba-sql',
      'postgresql-veri-tipleri-ve-depolama-maliyeti',
      'postgresql-constraint-trigger-view-ve-migration',
      'postgresql-jsonb-array-enum-ve-range-tipleri',
      'postgresql-declarative-partitioning-ve-bakim',
      'postgresql-partitionwise-inheritance-ve-fdw',
    ],
  },
  {
    id: 'security',
    step: '09',
    title: 'Güvenlik & Erişim Kontrolü',
    description: 'Roller ve Default Privileges, scram-sha-256 ve TLSv1.3 kurulumu, pg_stat_ssl oturum denetimi, Multi-Tenant RLS, SECURITY DEFINER ve Hardening.',
    entryHref: '/posts/postgresql-guvenlik-ve-erisim-mimarisi',
    entryLabel: 'Güvenlik Mimarisi',
    slugs: [
      'postgresql-guvenlik-ve-erisim-mimarisi',
      'postgresql-rol-yetkilendirme-ve-default-privileges',
      'postgresql-authentication-hba-ve-ssl-tls',
      'postgresql-row-level-security-ve-multi-tenant',
      'postgresql-security-definer-ve-pgaudit',
      'postgresql-sifreleme-secret-ve-hardening-checklist',
    ],
  },
  {
    id: 'extensions-ha',
    step: '10',
    title: 'Eklentiler, TimescaleDB & HA',
    description: 'C hook mimarisi, teşhis eklentileri, TimescaleDB hypertable/columnar sıkıştırma, Patroni yüksek erişebilirlik ve PostgREST.',
    entryHref: '/posts/postgresql-extension-mimarisi-ve-c-hooks',
    entryLabel: 'Eklentiler & Ekosistem',
    slugs: [
      'postgresql-extension-mimarisi-ve-c-hooks',
      'postgresql-teshis-ve-dba-eklentileri',
      'timescaledb-mimarisi-ve-kullanim-rehberi',
      'timescaledb-hypertable-ve-chunk-mimarisi',
      'timescaledb-columnar-sikistirma-ve-retention',
      'timescaledb-continuous-aggregates-ve-analitik',
      'timescaledb-production-tuning-ve-operasyon',
      'timescaledb-parallel-copy-ve-bulk-ingest',
      'timescaledb-sorgu-optimizasyonu-skipscan-ve-indeksleme',
      'timescaledb-ha-replikasyon-ve-katmanli-depolama',
      'pgvectorscale-ve-timescaledb-hibrit-vektor-mimarisi',
      'patroni-ile-postgresql-yuksek-erisebilirlik-ve-otomatik-failover',
      'postgrest-ile-postgresql-uzerinden-aninda-rest-api',
    ],
  },
];

export function resolveLearningStages(allPosts: CollectionEntry<'posts'>[]) {
  const postMap = new Map<string, CollectionEntry<'posts'>>();
  for (const post of allPosts) {
    postMap.set(getPostSlug(post), post);
  }

  return LEARNING_STAGES.map((stage) => {
    const resolvedPosts = stage.slugs
      .map((slug) => postMap.get(slug))
      .filter((p): p is CollectionEntry<'posts'> => Boolean(p));

    return {
      ...stage,
      posts: resolvedPosts,
      postCount: resolvedPosts.length,
    };
  });
}
