# 03 — Data

**Layer 3 of 14.** [← Previous layer](../02-infrastructure-orchestration/) · [Next layer →](../04-models-training/)

## What this layer is

This layer makes data durable, findable and governed. It covers ingestion, storage, databases, warehouses and indexes. It does not interpret or act on data; it stores and serves it.

## Categories

| Category | Examples |
|---|---|
| Ingestion & ETL | Airbyte · Fivetran · Unstructured · custom crawlers |
| Object storage & lakes | S3 · GCS · ADLS · Iceberg · Delta Lake |
| Warehouses | Snowflake · BigQuery · Redshift · Databricks · ClickHouse |
| OLTP / NoSQL / streaming | Postgres · MongoDB · Kafka · Redis · Cassandra |
| Vector databases | Pinecone · Qdrant · Weaviate · Milvus · pgvector |
| Graph databases | Neo4j · TigerGraph · Neptune · ArangoDB |
| Semantic layer | dbt · Cube · AtScale · metrics definitions |
| Document AI / OCR | Textract · Azure Document Intelligence · Google Document AI |
| Enterprise search | Elastic · OpenSearch · Glean · Algolia |
| Data governance | lineage · catalog · ACLs · retention · data contracts |

## What it depends on

Layer 1 — compute. It may use Layer 2 when deployed at scale, but a local database does not need it.

## What it produces

Durable, queryable data.

## Visual

![Data](layer.svg)
