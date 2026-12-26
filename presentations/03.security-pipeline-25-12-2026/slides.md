---
theme: ../../theme
title: Security Pipeline
themeConfig:
  pageNumbers: true
---

# Security<br>Pipeline

## Aleksei Shishin

Student of Dostoevsky Omsk State University

---
layout: section
---

# Why Check Code?

---
class: arrows
---

# The *Problem*

Code goes to a repository **many times a day**, and mistakes go with it:

- **Secrets** committed to git
- **Misconfigurations** in Infrastructure as Code
- **Known vulnerabilities** in dependencies and images

> **Manual review** does not catch all of this. The check has to be **automatic**.

---
class: arrows
---

# The *Solution*

**One reusable workflow** for GitHub Actions that any repository can connect:

- Runs on a **self-hosted runner**
- Works **without Docker**, containers run with **Buildah**
- Produces **one verdict** and a report for every tool

> **Connect once** - get secret, IaC and vulnerability checks in **every pull request**.

---
layout: section
---

# What's Inside?

---

# What It *Scans*

- **gitleaks** - secrets
- **kics** - IaC misconfigurations
- **checkov** - IaC misconfigurations
- **trivy fs** - vulnerable dependencies (SCA)
- **trivy image** - vulnerable container images

The first three run **by default**, trivy is turned on **when needed**

---
class: matrix
---

# Coverage *Matrix*

| Tool | Secrets | IaC | Dependencies | Images | Default |
|------|---------|-----|--------------|--------|---------|
| **gitleaks** | *●* | | | | on |
| **kics** | | *●* | | | on |
| **checkov** | | *●* | | | on |
| **trivy fs** | | | *●* | | off |
| **trivy image** | | | | *●* | off |

---
class: steps
---

# How It *Works*

1. ### Prepare

   checkout \
   check inputs \
   log in to Zot

2. ### Verify

   cosign verify \
   pull images \
   get Trivy DB

3. ### Scan

   gitleaks \
   kics, checkov \
   trivy (optional)

4. ### Gate

   one verdict \
   job summary \
   reports

- With Zot credentials
- **After zot logout: no credentials**

---
layout: diagram
---

# Scan *Time*

<BarChart
  unit=" s"
  :series="['k3s', 'homelab-infra', 'backstage']"
  :groups="{
    gitleaks: [1, '<1', 4],
    kics: [5, 14, 5],
    checkov: [12, 10, 11],
    'trivy fs': [null, null, 1],
  }"
/>

Median scan time. Runs: k3s 15, homelab-infra 3, backstage 2. \
The whole job takes 39-90 s. Trivy was on only in backstage.

---
layout: image-right
image: /homelab.jpg
---

# Where It *Runs*

**Node 1** - k3s server \
Dell OptiPlex 3060 Micro \
i3-8100T, 16 GB RAM, 256 GB NVMe

**Node 2** - k3s agent \
Dell OptiPlex 5060 Micro \
i5-8500T, 16 GB RAM, 256 GB NVMe

**Network** - Cudy GS108E, 8-port gigabit

---
layout: diagram
---

# Cluster *Architecture*

<ClusterMap />

---
layout: section
---

# Can We Trust It?

---

# Supply Chain *Security*

- Scanner images are pinned by **digest**
- Signatures are verified with **cosign** before the pull
- Images come from my **golden** repository in **Zot**
- checkout and upload-artifact are pinned by **commit SHA**
- An image that fails the check is **not used**

---

# Secure by *Design*

- Zot credentials are **removed before** the scans start
- Only **allowed events** can start the pipeline
- The job token is **read-only**
- The scanned code is mounted **read-only**
- Trivy scans run **without network**
- gitleaks **redacts** found secrets in reports

---

# Reliable *Results*

- A **canary** with a known vulnerability checks that Trivy really works
- A Trivy DB older than **168 hours** is rejected
- If Zot has no DB, the **public** one is used
- A broken scan is an **error**, not a clean result
- Incomplete scans are **reported** as warnings

---
layout: section
---

# How to Use It?

---
class: arrows
---

# Quality *Gate*

By default the pipeline only **reports** findings, so a team can start softly.

- **raise-failure: true** fails the job
- Each tool can be made **blocking** separately
- Severity threshold is **HIGH** by default

> The threshold applies to **kics** and **fixable** trivy findings. Any **gitleaks** or **checkov** finding counts.

---
layout: diagram
---

# Job *Summary*

![Job summary of the security pipeline](/job-summary.png)

k3s repository: checkov found 2 issues with blocking on, so the job fails

---
layout: diagram
---

# Real *Findings*

<BarChart
  :series="['All findings', 'Gated']"
  :groups="{
    gitleaks: [0, 0],
    kics: [18, 0],
    checkov: [4, 4],
    'trivy fs': [89, 53],
    'trivy image': [160, 57],
  }"
/>

3 repositories, 20 runs: 271 findings, 114 gated. \
All / gated: k3s 8 / 2, homelab-infra 2 / 1, backstage 261 / 111. \
backstage is my developer portal: many dependencies, and the only repo with Trivy on.

---
class: small-code
---

# Quickstart

```yaml
# .github/workflows/security.yml
name: security
on:
  push: { branches: [main] }
  pull_request:
permissions:
  contents: read
jobs:
  security:
    if: github.event.pull_request.head.repo.fork != true
    uses: as-platform/security-pipeline/.github/workflows/security-pipeline.yml@main
    secrets:
      zot-user: ${{ secrets.ZOT_USER }}
      zot-password: ${{ secrets.ZOT_PASSWORD }}
```

---
layout: section
---

# Summing Up

---
class: arrows
---

# Current *Limitations*

- Scans are **not isolated** from the runner
- Connect only **trusted** repositories
- Pull requests from **forks** are not scanned
- Trivy checks are **off by default**
- Own actions use **@main**, not a fixed SHA

> The pipeline does not replace review. It catches **typical mistakes** before they reach **production**.

---
layout: diagram
---

# The *Platform*

![QR code: github.com/as-platform](/platform-qr.png)

### *github.com/as-platform*

Source code of the pipeline and the whole platform

---
layout: end
---

# Thank you!

**tg**: @worldstxrmoney \
**github**: github.com/alexeyshishin

## Aleksei Shishin

Student of Dostoevsky Omsk State University
