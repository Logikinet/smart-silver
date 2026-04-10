CREATE TABLE IF NOT EXISTS silver_elder_profile (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT NOT NULL COMMENT '关联 system_users/member_users',
  real_name VARCHAR(50) NOT NULL,
  gender TINYINT NULL,
  birthday DATE NULL,
  phone VARCHAR(20) NULL,
  address VARCHAR(255) NULL,
  avatar_url VARCHAR(255) NULL,
  chronic_disease VARCHAR(255) NULL,
  allergy_info VARCHAR(255) NULL,
  font_mode VARCHAR(20) DEFAULT 'large',
  voice_mode TINYINT DEFAULT 1,
  remark VARCHAR(255) NULL,
  create_time DATETIME NOT NULL,
  update_time DATETIME NOT NULL,
  tenant_id BIGINT NOT NULL DEFAULT 1,
  deleted BIT DEFAULT b'0',
  KEY idx_user_id (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS silver_family_bind (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  elder_user_id BIGINT NOT NULL,
  family_user_id BIGINT NOT NULL,
  relation_type VARCHAR(20) NOT NULL,
  is_emergency_contact TINYINT DEFAULT 0,
  create_time DATETIME NOT NULL,
  update_time DATETIME NOT NULL,
  tenant_id BIGINT NOT NULL DEFAULT 1,
  deleted BIT DEFAULT b'0',
  KEY idx_elder_user_id (elder_user_id),
  KEY idx_family_user_id (family_user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS silver_health_record (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  elder_user_id BIGINT NOT NULL,
  record_type VARCHAR(20) NOT NULL COMMENT 'blood_pressure,blood_sugar',
  systolic_value INT NULL,
  diastolic_value INT NULL,
  single_value DECIMAL(10,2) NULL,
  unit VARCHAR(20) NULL,
  source_type VARCHAR(20) DEFAULT 'manual',
  ai_comment VARCHAR(255) NULL,
  record_time DATETIME NOT NULL,
  create_time DATETIME NOT NULL,
  update_time DATETIME NOT NULL,
  tenant_id BIGINT NOT NULL DEFAULT 1,
  deleted BIT DEFAULT b'0',
  KEY idx_elder_user_id (elder_user_id),
  KEY idx_record_type (record_type),
  KEY idx_record_time (record_time)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS silver_reminder (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  elder_user_id BIGINT NOT NULL,
  reminder_type VARCHAR(20) NOT NULL COMMENT 'medicine,schedule,checkup',
  title VARCHAR(100) NOT NULL,
  content VARCHAR(255) NULL,
  remind_time DATETIME NOT NULL,
  repeat_rule VARCHAR(50) NULL,
  status VARCHAR(20) DEFAULT 'enabled',
  last_trigger_time DATETIME NULL,
  create_time DATETIME NOT NULL,
  update_time DATETIME NOT NULL,
  tenant_id BIGINT NOT NULL DEFAULT 1,
  deleted BIT DEFAULT b'0',
  KEY idx_elder_user_id (elder_user_id),
  KEY idx_remind_time (remind_time),
  KEY idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS silver_emergency_record (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  elder_user_id BIGINT NOT NULL,
  emergency_type VARCHAR(20) DEFAULT 'manual_sos',
  content VARCHAR(255) NULL,
  lng DECIMAL(10,6) NULL,
  lat DECIMAL(10,6) NULL,
  address VARCHAR(255) NULL,
  status VARCHAR(20) DEFAULT 'pending',
  handled_by BIGINT NULL,
  handled_time DATETIME NULL,
  create_time DATETIME NOT NULL,
  update_time DATETIME NOT NULL,
  tenant_id BIGINT NOT NULL DEFAULT 1,
  deleted BIT DEFAULT b'0',
  KEY idx_elder_user_id (elder_user_id),
  KEY idx_status (status),
  KEY idx_create_time (create_time)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS silver_chat_session (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  elder_user_id BIGINT NOT NULL,
  session_no VARCHAR(64) NOT NULL,
  session_title VARCHAR(100) NULL,
  scene_type VARCHAR(20) DEFAULT 'general',
  status VARCHAR(20) DEFAULT 'active',
  create_time DATETIME NOT NULL,
  update_time DATETIME NOT NULL,
  tenant_id BIGINT NOT NULL DEFAULT 1,
  deleted BIT DEFAULT b'0',
  UNIQUE KEY uk_session_no (session_no),
  KEY idx_elder_user_id (elder_user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS silver_chat_message (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  session_id BIGINT NOT NULL,
  role_type VARCHAR(20) NOT NULL COMMENT 'user,assistant,system,tool',
  content TEXT NOT NULL,
  content_type VARCHAR(20) DEFAULT 'text',
  tool_name VARCHAR(50) NULL,
  token_usage INT NULL,
  create_time DATETIME NOT NULL,
  tenant_id BIGINT NOT NULL DEFAULT 1,
  KEY idx_session_id (session_id),
  KEY idx_create_time (create_time)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

