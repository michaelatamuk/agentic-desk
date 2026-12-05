# 08 — Tools & Connectors

**Layer 8 of 14.** [← Previous layer](../07-memory-context-retrieval/) · [Next layer →](../09-protocols/)

## What this layer is

A loop without tools can only talk. This layer gives it actions: connectors to external systems, automation platforms, tool definitions and the credentials to use them. It does not standardise how tools are described across products; it only provides capabilities.

## Categories

| Category | Examples |
|---|---|
| SaaS connectors | Composio · Arcade · Zapier · n8n · Merge |
| RPA & iPaaS | UiPath · Automation Anywhere · Workato · MuleSoft |
| Code execution | interpreters · sandboxes · notebooks · REPL |
| Documents & sheets | PDF · Word · Excel · slides · Google Docs |
| Email & calendar | Gmail · Outlook · Google Calendar · CalDAV |
| CRM & ERP | Salesforce · HubSpot · SAP · NetSuite |
| Search & scraping | web search · crawlers · readers · SerpAPI |
| Tool registry & auth | definitions · scopes · secrets · OAuth · consent |

## What it depends on

Layer 6 — agent runtime. It runs on layers 1–2.

## What it produces

Actions on external systems.

## Visual

![Tools & Connectors](layer.svg)
