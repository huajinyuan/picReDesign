{
  "app_name": "AI助手机器人",
  "app_description": "AI智能助手，支持消息交互和图片处理",
  "app_type": "bot",
  "permissions": [
    {
      "scope": "im:message",
      "description": "获取与发送单聊、群组消息",
      "required": true
    },
    {
      "scope": "im:message:send_as_bot",
      "description": "机器人发送消息",
      "required": true
    },
    {
      "scope": "im:resource",
      "description": "获取消息中的资源文件（图片、文件等）",
      "required": true
    },
    {
      "scope": "im:image",
      "description": "上传下载图片",
      "required": true
    },
    {
      "scope": "im:chat",
      "description": "获取群组信息、创建群组",
      "required": false
    },
    {
      "scope": "im:chat:readonly",
      "description": "读取群信息",
      "required": false
    },
    {
      "scope": "contact:user.id:readonly",
      "description": "读取用户基本信息（用户ID）",
      "required": false
    },
    {
      "scope": "sheets:spreadsheet",
      "description": "读写电子表格",
      "required": false
    },
    {
      "scope": "docx:document",
      "description": "读写文档",
      "required": false
    },
    {
      "scope": "drive:drive",
      "description": "读写云盘文件",
      "required": false
    }
  ],
  "event_subscriptions": [
    {
      "event": "im.message.receive_v1",
      "description": "接收消息事件",
      "required": true
    },
    {
      "event": "im.chat.member.bot.added_v1",
      "description": "机器人被拉入群",
      "required": false
    },
    {
      "event": "im.chat.member.bot.deleted_v1",
      "description": "机器人被移出群",
      "required": false
    }
  ],
  "bot_config": {
    "enable_bot": true,
    "enable_group_at": true,
    "enable_private_chat": true
  }
}
