## 1. Architecture design

```mermaid
graph TD
    A[User Browser] --> B[React Frontend Application]
    B --> C[Supabase SDK]
    C --> D[Supabase Service]
    B --> E[AI Service API]

    subgraph "Frontend Layer"
        B
    end

    subgraph "Service Layer"
        D
        E
    end
```

## 2. Technology Description

- Frontend: React@18 + tailwindcss@3 + vite
- Initialization Tool: vite-init
- Backend: Supabase
- Database: Supabase (PostgreSQL)
- AI Service: External LLM API integration

## 3. Route definitions

| Route | Purpose |
|-------|---------|
| / | Home page / Workbench, displays AI dialog and budget decision workbench |
| /export | Export report page, configure and download analysis reports |
| /share | Share settings page, configure sharing permissions and links |

## 4. API definitions

### 4.1 Core API

#### Budget Data Query

```
GET /api/budget/overview
```

Request:
| Param Name | Param Type | isRequired | Description |
|------------|------------|------------|-------------|
| activity_id | string | true | Activity identifier |
| time_range | string | true | Time range (e.g., '2024-06-01,2024-06-18') |
| coupon_type | string | false | Coupon type filter |

Response:
| Param Name | Param Type | Description |
|------------|------------|-------------|
| total_budget | number | Total budget amount |
| consumed | number | Consumed amount |
| remaining | number | Remaining budget |
| consume_rate | number | Consumption rate (0-1) |
| trend_data | array | Daily consumption trend |

Example:
```json
{
  "total_budget": 10000000,
  "consumed": 6500000,
  "remaining": 3500000,
  "consume_rate": 0.65,
  "trend_data": [
    {"date": "2024-06-01", "amount": 500000},
    {"date": "2024-06-02", "amount": 600000}
  ]
}
```

#### AI Chat

```
POST /api/ai/chat
```

Request:
| Param Name | Param Type | isRequired | Description |
|------------|------------|------------|-------------|
| message | string | true | User message |
| context | object | false | Current context (activity_id, filters) |
| history | array | false | Chat history |

Response:
| Param Name | Param Type | Description |
|------------|------------|-------------|
| reply | string | AI reply message |
| action | object | Suggested UI action (optional) |

#### Prediction Analysis

```
GET /api/budget/prediction
```

Request:
| Param Name | Param Type | isRequired | Description |
|------------|------------|------------|-------------|
| activity_id | string | true | Activity identifier |
| scenario | string | false | Scenario type (optimistic/normal/pessimistic) |

Response:
| Param Name | Param Type | Description |
|------------|------------|-------------|
| predicted_deplete_date | string | Predicted budget depletion date |
| confidence_interval | object | Upper and lower bounds |
| forecast_curve | array | Daily forecast data points |

#### Simulation

```
POST /api/budget/simulate
```

Request:
| Param Name | Param Type | isRequired | Description |
|------------|------------|------------|-------------|
| activity_id | string | true | Activity identifier |
| parameters | object | true | Simulation parameters (total_budget, coupon_value, etc.) |

Response:
| Param Name | Param Type | Description |
|------------|------------|-------------|
| simulated_curve | array | Simulated consumption curve |
| comparison | object | Comparison with current plan |

#### Export Report

```
POST /api/report/export
```

Request:
| Param Name | Param Type | isRequired | Description |
|------------|------------|------------|-------------|
| activity_id | string | true | Activity identifier |
| format | string | true | Export format (pdf/excel/ppt) |
| modules | array | true | Included analysis modules |
| time_range | string | true | Report time range |

Response:
| Param Name | Param Type | Description |
|------------|------------|-------------|
| download_url | string | Temporary download URL |
| expires_at | string | URL expiration time |

#### Share Configuration

```
POST /api/share/create
```

Request:
| Param Name | Param Type | isRequired | Description |
|------------|------------|------------|-------------|
| activity_id | string | true | Activity identifier |
| expires_in | number | false | Validity period in hours |
| password | string | false | Access password |
| permissions | object | false | View/edit permissions |

Response:
| Param Name | Param Type | Description |
|------------|------------|-------------|
| share_url | string | Shareable URL |
| share_id | string | Share identifier |

## 5. Server architecture diagram

```mermaid
graph TD
    A[Client / Frontend] --> B[Controller Layer]
    B --> C[Service Layer]
    C --> D[Repository Layer]
    D --> E[(Supabase Database)]
    C --> F[AI Service Client]
    F --> G[External LLM API]

    subgraph Server
        B
        C
        D
        F
    end
```

## 6. Data model

### 6.1 Data model definition

```mermaid
erDiagram
    ACTIVITY ||--o{ BUDGET_DAILY : has
    ACTIVITY ||--o{ COUPON_TYPE : contains
    ACTIVITY ||--o{ PREDICTION : generates
    ACTIVITY ||--o{ ALERT_RULE : monitors
    ACTIVITY ||--o{ SHARE_CONFIG : shared_via

    ACTIVITY {
        uuid id PK
        string name
        string status
        date start_date
        date end_date
        decimal total_budget
        timestamp created_at
    }

    BUDGET_DAILY {
        uuid id PK
        uuid activity_id FK
        date record_date
        decimal consumed_amount
        decimal remaining_amount
        int issued_count
        int used_count
    }

    COUPON_TYPE {
        uuid id PK
        uuid activity_id FK
        string name
        decimal face_value
        decimal budget_allocated
        decimal budget_consumed
    }

    PREDICTION {
        uuid id PK
        uuid activity_id FK
        string scenario_type
        date predicted_deplete_date
        json forecast_data
        timestamp created_at
    }

    ALERT_RULE {
        uuid id PK
        uuid activity_id FK
        string rule_name
        string condition_type
        decimal threshold_value
        string status
    }

    SHARE_CONFIG {
        uuid id PK
        uuid activity_id FK
        string share_token
        string password_hash
        timestamp expires_at
        json permissions
    }

    CHAT_HISTORY {
        uuid id PK
        uuid activity_id FK
        string user_message
        string ai_reply
        json context
        timestamp created_at
    }
```

### 6.2 Data Definition Language

Activity Table (activities)
```sql
-- create table
CREATE TABLE activities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    status VARCHAR(50) DEFAULT 'active' CHECK (status IN ('active', 'paused', 'ended')),
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    total_budget DECIMAL(15, 2) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- grants
GRANT SELECT ON activities TO anon;
GRANT ALL PRIVILEGES ON activities TO authenticated;
```

Budget Daily Table (budget_daily)
```sql
-- create table
CREATE TABLE budget_daily (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    activity_id UUID NOT NULL,
    record_date DATE NOT NULL,
    consumed_amount DECIMAL(15, 2) DEFAULT 0,
    remaining_amount DECIMAL(15, 2) DEFAULT 0,
    issued_count INTEGER DEFAULT 0,
    used_count INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(activity_id, record_date)
);

-- create index
CREATE INDEX idx_budget_daily_activity_id ON budget_daily(activity_id);
CREATE INDEX idx_budget_daily_record_date ON budget_daily(record_date);

-- grants
GRANT SELECT ON budget_daily TO anon;
GRANT ALL PRIVILEGES ON budget_daily TO authenticated;
```

Coupon Type Table (coupon_types)
```sql
-- create table
CREATE TABLE coupon_types (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    activity_id UUID NOT NULL,
    name VARCHAR(100) NOT NULL,
    face_value DECIMAL(10, 2) NOT NULL,
    budget_allocated DECIMAL(15, 2) DEFAULT 0,
    budget_consumed DECIMAL(15, 2) DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- create index
CREATE INDEX idx_coupon_types_activity_id ON coupon_types(activity_id);

-- grants
GRANT SELECT ON coupon_types TO anon;
GRANT ALL PRIVILEGES ON coupon_types TO authenticated;
```

Prediction Table (predictions)
```sql
-- create table
CREATE TABLE predictions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    activity_id UUID NOT NULL,
    scenario_type VARCHAR(50) DEFAULT 'normal' CHECK (scenario_type IN ('optimistic', 'normal', 'pessimistic')),
    predicted_deplete_date DATE,
    forecast_data JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- create index
CREATE INDEX idx_predictions_activity_id ON predictions(activity_id);

-- grants
GRANT SELECT ON predictions TO anon;
GRANT ALL PRIVILEGES ON predictions TO authenticated;
```

Alert Rule Table (alert_rules)
```sql
-- create table
CREATE TABLE alert_rules (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    activity_id UUID NOT NULL,
    rule_name VARCHAR(255) NOT NULL,
    condition_type VARCHAR(50) NOT NULL CHECK (condition_type IN ('consume_rate', 'daily_amount', 'remaining_days')),
    threshold_value DECIMAL(10, 2) NOT NULL,
    status VARCHAR(50) DEFAULT 'active' CHECK (status IN ('active', 'paused')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- create index
CREATE INDEX idx_alert_rules_activity_id ON alert_rules(activity_id);

-- grants
GRANT SELECT ON alert_rules TO anon;
GRANT ALL PRIVILEGES ON alert_rules TO authenticated;
```

Share Config Table (share_configs)
```sql
-- create table
CREATE TABLE share_configs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    activity_id UUID NOT NULL,
    share_token VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255),
    expires_at TIMESTAMP WITH TIME ZONE,
    permissions JSONB DEFAULT '{"view": true, "edit": false}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- create index
CREATE INDEX idx_share_configs_token ON share_configs(share_token);
CREATE INDEX idx_share_configs_activity_id ON share_configs(activity_id);

-- grants
GRANT SELECT ON share_configs TO anon;
GRANT ALL PRIVILEGES ON share_configs TO authenticated;
```

Chat History Table (chat_history)
```sql
-- create table
CREATE TABLE chat_history (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    activity_id UUID NOT NULL,
    user_message TEXT NOT NULL,
    ai_reply TEXT NOT NULL,
    context JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- create index
CREATE INDEX idx_chat_history_activity_id ON chat_history(activity_id);
CREATE INDEX idx_chat_history_created_at ON chat_history(created_at DESC);

-- grants
GRANT SELECT ON chat_history TO anon;
GRANT ALL PRIVILEGES ON chat_history TO authenticated;
```

### 6.3 Row Level Security Policies

```sql
-- Enable RLS on all tables
ALTER TABLE activities ENABLE ROW LEVEL SECURITY;
ALTER TABLE budget_daily ENABLE ROW LEVEL SECURITY;
ALTER TABLE coupon_types ENABLE ROW LEVEL SECURITY;
ALTER TABLE predictions ENABLE ROW LEVEL SECURITY;
ALTER TABLE alert_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE share_configs ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_history ENABLE ROW LEVEL SECURITY;

-- Activities policies
CREATE POLICY "Allow anonymous read access" ON activities
    FOR SELECT TO anon USING (true);

CREATE POLICY "Allow authenticated full access" ON activities
    FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Budget daily policies
CREATE POLICY "Allow anonymous read access" ON budget_daily
    FOR SELECT TO anon USING (true);

CREATE POLICY "Allow authenticated full access" ON budget_daily
    FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Apply similar patterns to other tables
```
