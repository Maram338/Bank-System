export const emailTemp = (otp) => {
    return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Verification Code</title>
</head>
<body style="margin:0; padding:0; background-color:#f4f6f8; font-family:Arial, sans-serif;">

  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f6f8; padding:20px;">
    <tr>
      <td align="center">

        <!-- Container -->
        <table width="400" cellpadding="0" cellspacing="0" style="background:#ffffff; border-radius:8px;">
          
          <!-- Header -->
          <tr>
            <td style="background:#003366; color:#ffffff; text-align:center; padding:15px; font-size:18px; font-weight:bold;">
              Verification Code
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:25px; text-align:center; color:#333333;">
              
              <p style="font-size:14px;">
                Use this OTP to proceed:
              </p>

              <!-- OTP -->
              <div style="margin:25px 0;">
                <span style="font-size:26px; letter-spacing:6px; font-weight:bold; color:#003366; border:2px dashed #003366; padding:12px 20px; display:inline-block;">
                  ${otp}
                </span>
              </div>

              <p style="font-size:13px;">
                Do not share this code.
              </p>

            </td>
          </tr>

        </table>

      </td>
    </tr>
  </table>

</body>
</html>`
}