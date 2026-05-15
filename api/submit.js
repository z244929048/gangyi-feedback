const { Resend } = require('resend');

module.exports = async function handler(req, res) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // Only allow POST
  if (req.method !== 'POST') {
    return res.status(405).json({ message: '只支持 POST 请求' });
  }

  try {
    const { labels, feedback, submitType, wechatName } = req.body;

    // Validation
    if (!feedback || !feedback.trim()) {
      return res.status(400).json({ message: '请填写反馈内容' });
    }

    // Format submission time
    const now = new Date();
    const submissionTime = `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日 ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    // Prepare email content
    const labelsText = labels && labels.length > 0 ? labels.join('、') : '未选择标签';
    const submitTypeText = submitType === 'anonymous' ? '匿名提交' : '微信同名提交';
    const displayName = submitType === 'wechat' && wechatName ? wechatName : '（未填写）';

    // HTML email template
    const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>客户反馈通知</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f5f5f5;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f5f5f5; padding: 40px 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.05);">
          <!-- Header -->
          <tr>
            <td style="background-color: #2C2A26; padding: 40px 48px; text-align: center;">
              <h1 style="margin: 0; color: #FAF8F5; font-size: 24px; font-weight: 500; letter-spacing: 0.1em;">港艺奢护｜海雅缤纷城店</h1>
              <p style="margin: 12px 0 0; color: #B8A99A; font-size: 14px;">客户反馈通知</p>
            </td>
          </tr>
          
          <!-- Content -->
          <tr>
            <td style="padding: 48px;">
              <!-- Submit Info -->
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 32px;">
                <tr>
                  <td style="padding: 16px 0; border-bottom: 1px solid #E8E4DE;">
                    <span style="color: #7A7670; font-size: 13px; display: block; margin-bottom: 4px;">提交时间</span>
                    <span style="color: #2C2A26; font-size: 15px;">${submissionTime}</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 16px 0; border-bottom: 1px solid #E8E4DE;">
                    <span style="color: #7A7670; font-size: 13px; display: block; margin-bottom: 4px;">提交方式</span>
                    <span style="color: #2C2A26; font-size: 15px;">${submitTypeText}</span>
                  </td>
                </tr>
                ${submitType === 'wechat' ? `
                <tr>
                  <td style="padding: 16px 0; border-bottom: 1px solid #E8E4DE;">
                    <span style="color: #7A7670; font-size: 13px; display: block; margin-bottom: 4px;">微信昵称</span>
                    <span style="color: #2C2A26; font-size: 15px;">${displayName}</span>
                  </td>
                </tr>
                ` : ''}
              </table>

              <!-- Labels -->
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 32px;">
                <tr>
                  <td style="padding-bottom: 16px;">
                    <span style="color: #7A7670; font-size: 13px; text-transform: uppercase; letter-spacing: 0.1em;">反馈标签</span>
                  </td>
                </tr>
                <tr>
                  <td>
                    <div style="display: flex; flex-wrap: wrap; gap: 8px;">
                      ${labels && labels.length > 0 ? labels.map(label => `
                        <span style="display: inline-block; padding: 8px 16px; background-color: #FAF8F5; border: 1px solid #E8E4DE; border-radius: 2px; color: #2C2A26; font-size: 14px;">${label}</span>
                      `).join('') : '<span style="color: #7A7670; font-size: 14px;">未选择标签</span>'}
                    </div>
                  </td>
                </tr>
              </table>

              <!-- Feedback Content -->
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="padding-bottom: 16px;">
                    <span style="color: #7A7670; font-size: 13px; text-transform: uppercase; letter-spacing: 0.1em;">反馈内容</span>
                  </td>
                </tr>
                <tr>
                  <td style="background-color: #FAF8F5; padding: 24px; border-radius: 4px;">
                    <p style="margin: 0; color: #2C2A26; font-size: 15px; line-height: 1.8; white-space: pre-wrap; word-break: break-word;">${escapeHtml(feedback)}</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color: #FAF8F5; padding: 24px 48px; text-align: center; border-top: 1px solid #E8E4DE;">
              <p style="margin: 0; color: #B8A99A; font-size: 12px;">此邮件由系统自动发送 · 港艺奢护客户反馈系统</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
    `;

    // Plain text version
    const textContent = `
港艺奢护｜海雅缤纷城店 - 客户反馈通知

提交时间：${submissionTime}
提交方式：${submitTypeText}
${submitType === 'wechat' ? `微信昵称：${displayName}` : ''}

反馈标签：
${labels && labels.length > 0 ? labels.map(label => `  • ${label}`).join('\n') : '  （未选择标签）'}

反馈内容：
${feedback}

---
此邮件由系统自动发送
    `.trim();

    // Initialize Resend
    const resend = new Resend(process.env.RESEND_API_KEY);

    // Send email
    const { data, error } = await resend.emails.send({
      from: process.env.EMAIL_FROM || 'feedback@gangyi.app',
      to: process.env.NOTIFICATION_EMAIL,
      subject: `【客户反馈】港艺奢护 - ${submissionTime}`,
      html: htmlContent,
      text: textContent
    });

    if (error) {
      console.error('Resend error:', error);
      return res.status(500).json({ 
        success: false,
        message: '邮件发送失败，请稍后重试' 
      });
    }

    return res.status(200).json({ 
      success: true,
      message: '提交成功' 
    });

  } catch (error) {
    console.error('Server error:', error);
    return res.status(500).json({ 
      success: false,
      message: '服务器错误，请稍后重试' 
    });
  }
};

// Helper function to escape HTML
function escapeHtml(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, m => map[m]);
}
