# Run from the repository root after editing catalog.mjs. Commit the rendered HTML.
$ErrorActionPreference = 'Stop'
$OutputEncoding = [Console]::OutputEncoding = [System.Text.UTF8Encoding]::new($false)
foreach ($page in 'index.html','drop-chain.html','about.html','contact.html','orders.html','review.html','size-guide.html','how-to-use.html') {
  $result = Get-Content -Raw -Encoding utf8 $page | node scripts/render-catalog.mjs $page
  if ($LASTEXITCODE) { throw "Cannot render $page" }
  Set-Content -Path $page -Value $result -Encoding utf8
}
