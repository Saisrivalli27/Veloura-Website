# test-otp.ps1
# Script to test OTP functionality

$baseUrl = "http://localhost:8080/api/auth"
$email = "test.user@example.com"

Write-Host "========================================="
Write-Host "OTP Authentication Test Suite"
Write-Host "========================================="
Write-Host ""

# 1. Request OTP
Write-Host "1. Requesting OTP for $email..."
$requestBody = @{ email = $email } | ConvertTo-Json
$response = Invoke-WebRequest -Uri "$baseUrl/request-otp" -Method Post -Body $requestBody -ContentType "application/json" -ErrorAction Stop
Write-Host "Response: $($response.Content)"
Write-Host "=> Check your backend console logs for the OTP code (TEST MODE)"
Write-Host ""

$otpCode = Read-Host "Enter the 6-digit OTP code printed in the backend console"

# 2. Verify Valid OTP
Write-Host ""
Write-Host "2. Verifying valid OTP..."
$verifyBody = @{ email = $email; otp = $otpCode } | ConvertTo-Json
try {
    $verifyResponse = Invoke-WebRequest -Uri "$baseUrl/verify-otp" -Method Post -Body $verifyBody -ContentType "application/json" -ErrorAction Stop
    $result = $verifyResponse.Content | ConvertFrom-Json
    Write-Host "SUCCESS! Received Access Token: $($result.accessToken.Substring(0, 20))..."
} catch {
    Write-Host "FAILED: $($_.Exception.Message)"
}
Write-Host ""

# 3. Verify Reused OTP
Write-Host "3. Testing reused OTP (should fail)..."
try {
    $reusedResponse = Invoke-WebRequest -Uri "$baseUrl/verify-otp" -Method Post -Body $verifyBody -ContentType "application/json"
    Write-Host "FAILED: Should have rejected the reused OTP"
} catch {
    Write-Host "SUCCESS: Rejected reused OTP. Error: $($_.Exception.Message)"
    if ($_.ErrorDetails) {
        Write-Host "Details: $($_.ErrorDetails.Message)"
    }
}
Write-Host ""

# 4. Request another OTP for Rate Limit testing
Write-Host "4. Testing Rate Limiting..."
for ($i = 1; $i -le 6; $i++) {
    Write-Host "Request $i..."
    try {
        $r = Invoke-WebRequest -Uri "$baseUrl/request-otp" -Method Post -Body $requestBody -ContentType "application/json"
        Write-Host "  Success"
    } catch {
        Write-Host "  Blocked: $($_.Exception.Message)"
        if ($_.ErrorDetails) {
            Write-Host "  Details: $($_.ErrorDetails.Message)"
        }
    }
}

Write-Host ""
Write-Host "Done!"
