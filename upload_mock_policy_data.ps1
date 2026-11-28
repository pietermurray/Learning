$ErrorActionPreference = 'Stop'

$bucketName = Read-Host 'Enter your S3 bucket name'
if ([string]::IsNullOrWhiteSpace($bucketName)) {
    throw 'A bucket name is required.'
}

$filePath = Join-Path $PSScriptRoot 'mock_policy_data.csv'
if (-not (Test-Path -LiteralPath $filePath -PathType Leaf)) {
    throw "Could not find mock_policy_data.csv beside this script: $filePath"
}

if (-not (Get-Command aws -ErrorAction SilentlyContinue)) {
    throw 'AWS CLI was not found. Install and configure AWS CLI, then run this script again.'
}

$objectUri = "s3://$bucketName/incoming/mock_policy_data.csv"
& aws s3 cp $filePath $objectUri
if ($LASTEXITCODE -ne 0) {
    throw "Upload failed. Check your bucket name, AWS CLI login, and S3 permissions."
}

Write-Host "Upload complete: $objectUri"
