export interface NavArticleItem {
  title: string;
  href: string;
  children?: NavArticleItem[];
}

export interface NavSection {
  id: string;
  title: string;
  overviewHref?: string;
  items: NavArticleItem[];
}

export interface SectionColorRole {
  dot: string;
  headerBg: string;
  headerText: string;
  toggleText: string;
  treeBorder: string;
  groupBorder: string;
}

export interface FlatNavItem {
  title: string;
  href: string;
  sectionTitle: string;
  parentTitle?: string;
}

export const navSections: NavSection[] = [
  {
    id: 'postgresql',
    title: 'PostgreSQL',
    overviewHref: '/posts/postgresql-mimarisi-ve-calisma-prensipleri',
    items: [
      {
        title: 'Mimari & Süreç Modeli',
        href: '/posts/postgresql-mimarisi-ve-calisma-prensipleri',
        children: [
          {
            title: 'Bellek & shared_buffers',
            href: '/posts/postgresql-bellek-yonetimi'
          },
          {
            title: '8KB Page & Tuple Düzeni',
            href: '/posts/postgresql-data-page-ve-tuple'
          },
          {
            title: 'MVCC, Autovacuum & WAL',
            href: '/posts/postgresql-mvcc-ve-wal'
          },
          {
            title: 'WAL & Checkpoint Düzeni',
            href: '/posts/postgresql-wal-ve-checkpoint-mimarisi'
          },
          {
            title: 'Crash Recovery & WAL',
            href: '/posts/postgresql-crash-recovery-ve-wal-yonetimi'
          },
          {
            title: 'Sorgu Yaşam Döngüsü',
            href: '/posts/postgresql-sorgu-yasam-dongusu'
          },
          {
            title: 'Cluster, OID & PGDATA',
            href: '/posts/postgresql-cluster-oid-ve-pgdata'
          },
          {
            title: 'İç Kilitler & Wait Events',
            href: '/posts/postgresql-ic-kilitler-ve-wait-events'
          },
          {
            title: 'Arka Plan Süreçleri',
            href: '/posts/postgresql-arka-plan-surecleri'
          }
        ]
      },
      {
        title: 'Kurulum & Servis Yönetimi',
        href: '/posts/postgresql-kurulum-ve-servis-yonetimi',
        children: [
          {
            title: 'PGDG, Kaynak Kod & initdb',
            href: '/posts/postgresql-kurulum-yontemleri-ve-initdb'
          },
          {
            title: 'systemd & Disk Yerleşimi',
            href: '/posts/postgresql-servis-yonetimi-ve-disk-yerlesimi'
          },
          {
            title: 'Multi-Instance & ICU',
            href: '/posts/postgresql-multi-instance-pgwrapper-ve-collation'
          }
        ]
      },
      {
        title: 'Konfigürasyon & Parametreler',
        href: '/posts/postgresql-konfigurasyon-ve-parametre-yonetimi',
        children: [
          {
            title: 'postgresql.conf & HBA',
            href: '/posts/postgresql-konfigurasyon-dosyalari-ve-hba'
          },
          {
            title: 'Bağlamlar & SIGHUP/Restart',
            href: '/posts/postgresql-parametre-baglamlari-ve-hiyerarsi'
          },
          {
            title: 'Parametre Tuning Rehberi',
            href: '/posts/postgresql-parametre-gruplari-ve-tuning'
          }
        ]
      },
      {
        title: 'Kilitler & Eşzamanlılık',
        href: '/posts/postgresql-kilit-mekanizmalari-ve-eszamanlilik',
        children: [
          {
            title: 'Table & Row Lock Modları',
            href: '/posts/postgresql-table-ve-row-lock-modlari'
          },
          {
            title: 'Lock & Blocking Analizi',
            href: '/posts/postgresql-lock-ve-blocking-analizi'
          },
          {
            title: 'Deadlock & Timeout Yönetimi',
            href: '/posts/postgresql-deadlock-ve-timeout-yonetimi'
          },
          {
            title: 'Advisory Kilitler & Lab',
            href: '/posts/postgresql-advisory-kilitler-ve-lab'
          },
          {
            title: 'Zero-Downtime DDL Rehberi',
            href: '/posts/postgresql-zero-downtime-ddl-rehberi'
          }
        ]
      },
      {
        title: 'MVCC & Vacuum Mimarisi',
        href: '/posts/postgresql-mvcc-transaction-ve-vacuum',
        children: [
          {
            title: 'Tuple Görünürlüğü & xmin',
            href: '/posts/postgresql-mvcc-ve-tuple-gorunurlugu'
          },
          {
            title: 'İzolasyon Seviyeleri & SSI',
            href: '/posts/postgresql-transaction-izolasyon-seviyeleri-ve-ssi'
          },
          {
            title: 'Autovacuum & Bloat Yönetimi',
            href: '/posts/postgresql-autovacuum-tuning-ve-bloat-yonetimi'
          },
          {
            title: 'Wraparound & Freeze Yönetimi',
            href: '/posts/postgresql-transaction-wraparound-ve-freeze'
          },
          {
            title: 'Vacuum Bloklayıcıları & XMIN',
            href: '/posts/postgresql-autovacuum-engelleyicileri-ve-multixact'
          }
        ]
      },
      {
        title: "Index'ler & Erişim Yolları",
        href: '/posts/postgresql-index-mimarisi-ve-turleri',
        children: [
          {
            title: 'B-Tree & Sorgu Desenleri',
            href: '/posts/postgresql-btree-ic-yapisi-ve-sorgu-desenleri'
          },
          {
            title: 'Partial, Covering & Expression',
            href: '/posts/postgresql-partial-covering-ve-expression-indexler'
          },
          {
            title: 'GIN, GiST, BRIN & Hash',
            href: '/posts/postgresql-gin-gist-brin-ve-hash-indexler'
          },
          {
            title: 'Index Kullanımı & Duplicate',
            href: '/posts/postgresql-index-kullanim-analizi-ve-duplicate-tespiti'
          },
          {
            title: 'CONCURRENTLY, Bloat & amcheck',
            href: '/posts/postgresql-concurrently-index-bloat-ve-amcheck'
          },
          {
            title: 'Index & Constraint İlişkisi',
            href: '/posts/postgresql-index-ve-constraint-iliskisi'
          }
        ]
      },
      {
        title: 'Query Planner & Performans',
        href: '/posts/postgresql-query-planner-ve-performans-analizi',
        children: [
          {
            title: 'EXPLAIN & BUFFERS Okuma',
            href: '/posts/postgresql-explain-analyze-ve-buffers-rehberi'
          },
          {
            title: 'Scan & Join Algoritmaları',
            href: '/posts/postgresql-scan-tipleri-ve-join-algoritmalari'
          },
          {
            title: 'İstatistikler & Cardinality',
            href: '/posts/postgresql-istatistikler-ve-extended-statistics'
          },
          {
            title: 'Maliyet, Parallel, JIT & CTE',
            href: '/posts/postgresql-planner-maliyet-parallel-jit-ve-cte'
          },
          {
            title: 'Prepared Statements & Cache',
            href: '/posts/postgresql-prepared-statements-ve-plan-cache'
          },
          {
            title: 'Production Analiz & Regresyon',
            href: '/posts/postgresql-production-performans-analizi-ve-regresyon'
          }
        ]
      },
      {
        title: 'Veri Modelleme & DBA SQL',
        href: '/posts/postgresql-veri-modelleme-ve-dba-sql',
        children: [
          {
            title: 'Veri Tipleri & Depolama',
            href: '/posts/postgresql-veri-tipleri-ve-depolama-maliyeti'
          },
          {
            title: 'Constraint, Trigger & Migration',
            href: '/posts/postgresql-constraint-trigger-view-ve-migration'
          },
          {
            title: 'JSONB, Array, Enum & Range',
            href: '/posts/postgresql-jsonb-array-enum-ve-range-tipleri'
          },
          {
            title: 'Declarative Partitioning',
            href: '/posts/postgresql-declarative-partitioning-ve-bakim'
          },
          {
            title: 'Partition-Wise & postgres_fdw',
            href: '/posts/postgresql-partitionwise-inheritance-ve-fdw'
          }
        ]
      },
      {
        title: 'Güvenlik & Erişim Kontrolü',
        href: '/posts/postgresql-guvenlik-ve-erisim-mimarisi',
        children: [
          {
            title: 'Roller & Default Privileges',
            href: '/posts/postgresql-rol-yetkilendirme-ve-default-privileges'
          },
          {
            title: 'Auth, pg_hba, SSL & Session',
            href: '/posts/postgresql-authentication-hba-ve-ssl-tls'
          },
          {
            title: 'RLS & Multi-Tenant İzolasyon',
            href: '/posts/postgresql-row-level-security-ve-multi-tenant'
          },
          {
            title: 'SECURITY DEFINER & pgaudit',
            href: '/posts/postgresql-security-definer-ve-pgaudit'
          },
          {
            title: 'Şifreleme, Vault & Hardening',
            href: '/posts/postgresql-sifreleme-secret-ve-hardening-checklist'
          }
        ]
      }
    ]
  },
  {
    id: 'pg-extensions',
    title: 'Eklentiler & Ekosistem',
    overviewHref: '/posts/postgresql-extension-mimarisi-ve-c-hooks',
    items: [
      {
        title: 'Extension Mimarisi & Hooks',
        href: '/posts/postgresql-extension-mimarisi-ve-c-hooks'
      },
      {
        title: 'Teşhis & DBA Eklentileri',
        href: '/posts/postgresql-teshis-ve-dba-eklentileri'
      },
      {
        title: 'TimescaleDB: Genel Bakış',
        href: '/posts/timescaledb-mimarisi-ve-kullanim-rehberi',
        children: [
          {
            title: 'Hypertable & Chunk Boyutu',
            href: '/posts/timescaledb-hypertable-ve-chunk-mimarisi'
          },
          {
            title: 'Columnar Sıkıştırma & Retention',
            href: '/posts/timescaledb-columnar-sikistirma-ve-retention'
          },
          {
            title: 'Continuous Aggs & Analitik',
            href: '/posts/timescaledb-continuous-aggregates-ve-analitik'
          },
          {
            title: 'Production Tuning & Operasyon',
            href: '/posts/timescaledb-production-tuning-ve-operasyon'
          },
          {
            title: 'Parallel Copy & Bulk Ingest',
            href: '/posts/timescaledb-parallel-copy-ve-bulk-ingest'
          },
          {
            title: 'SkipScan & BRIN İndeksleme',
            href: '/posts/timescaledb-sorgu-optimizasyonu-skipscan-ve-indeksleme'
          },
          {
            title: 'Patroni HA & Katmanlı Depolama',
            href: '/posts/timescaledb-ha-replikasyon-ve-katmanli-depolama'
          },
          {
            title: 'pgvectorscale & DiskANN',
            href: '/posts/pgvectorscale-ve-timescaledb-hibrit-vektor-mimarisi'
          }
        ]
      },
      {
        title: 'Patroni: HA & Failover',
        href: '/posts/patroni-ile-postgresql-yuksek-erisebilirlik-ve-otomatik-failover'
      },
      {
        title: 'PostgREST: Otomatik API',
        href: '/posts/postgrest-ile-postgresql-uzerinden-aninda-rest-api'
      }
    ]
  }
];

export const sectionThemes: Record<string, SectionColorRole> = {
  postgresql: {
    dot: 'bg-blue-600 dark:bg-blue-400',
    headerBg: 'bg-blue-50/75 hover:bg-blue-100/80 dark:bg-blue-950/35 dark:hover:bg-blue-900/45',
    headerText: 'text-blue-950 dark:text-blue-100',
    toggleText: 'text-blue-700 group-hover:text-blue-900 dark:text-blue-300 dark:group-hover:text-blue-100',
    treeBorder: 'border-blue-300/80 dark:border-blue-700/60',
    groupBorder: 'border-blue-200/70 dark:border-blue-900/40'
  },
  'pg-extensions': {
    dot: 'bg-teal-600 dark:bg-teal-400',
    headerBg: 'bg-teal-50/75 hover:bg-teal-100/80 dark:bg-teal-950/35 dark:hover:bg-teal-900/45',
    headerText: 'text-teal-950 dark:text-teal-100',
    toggleText: 'text-teal-700 group-hover:text-teal-900 dark:text-teal-300 dark:group-hover:text-teal-100',
    treeBorder: 'border-teal-300/80 dark:border-teal-700/60',
    groupBorder: 'border-teal-200/70 dark:border-teal-900/40'
  },
  general: {
    dot: 'bg-slate-500 dark:bg-slate-400',
    headerBg: 'bg-[var(--bg-subtle)]/80 hover:bg-[var(--bg-subtle)]',
    headerText: 'text-[var(--text-muted)]',
    toggleText: 'text-[var(--text-dim)] group-hover:text-[var(--text)]',
    treeBorder: 'border-[var(--border)]',
    groupBorder: 'border-[var(--border)]/60'
  }
};

export function getSectionTheme(id: string): SectionColorRole {
  return sectionThemes[id] || sectionThemes.general;
}

export function getFlatNavigation(): FlatNavItem[] {
  const flat: FlatNavItem[] = [];
  for (const section of navSections) {
    for (const item of section.items) {
      flat.push({
        title: item.title,
        href: item.href,
        sectionTitle: section.title
      });
      if (item.children) {
        for (const child of item.children) {
          flat.push({
            title: child.title,
            href: child.href,
            sectionTitle: section.title,
            parentTitle: item.title
          });
        }
      }
    }
  }
  return flat;
}

export function getAdjacentNavItems(currentPath: string): {
  prev: FlatNavItem | null;
  next: FlatNavItem | null;
} {
  const flat = getFlatNavigation();
  const cleanPath = currentPath.replace(/\/+$/, '') || '/';
  const currentIndex = flat.findIndex(
    (item) => item.href.replace(/\/+$/, '') === cleanPath
  );

  if (currentIndex === -1) {
    return { prev: null, next: null };
  }

  return {
    prev: currentIndex > 0 ? flat[currentIndex - 1] : null,
    next: currentIndex < flat.length - 1 ? flat[currentIndex + 1] : null
  };
}
