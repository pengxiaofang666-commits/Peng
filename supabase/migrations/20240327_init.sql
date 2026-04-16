-- Create activities table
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

-- Budget daily table
CREATE TABLE budget_daily (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    activity_id UUID NOT NULL REFERENCES activities(id) ON DELETE CASCADE,
    record_date DATE NOT NULL,
    consumed_amount DECIMAL(15, 2) DEFAULT 0,
    remaining_amount DECIMAL(15, 2) DEFAULT 0,
    issued_count INTEGER DEFAULT 0,
    used_count INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(activity_id, record_date)
);

CREATE INDEX idx_budget_daily_activity_id ON budget_daily(activity_id);
CREATE INDEX idx_budget_daily_record_date ON budget_daily(record_date);

-- Coupon types table
CREATE TABLE coupon_types (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    activity_id UUID NOT NULL REFERENCES activities(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    face_value DECIMAL(10, 2) NOT NULL,
    budget_allocated DECIMAL(15, 2) DEFAULT 0,
    budget_consumed DECIMAL(15, 2) DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_coupon_types_activity_id ON coupon_types(activity_id);

-- Predictions table
CREATE TABLE predictions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    activity_id UUID NOT NULL REFERENCES activities(id) ON DELETE CASCADE,
    scenario_type VARCHAR(50) DEFAULT 'normal' CHECK (scenario_type IN ('optimistic', 'normal', 'pessimistic')),
    predicted_deplete_date DATE,
    forecast_data JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_predictions_activity_id ON predictions(activity_id);

-- Alert rules table
CREATE TABLE alert_rules (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    activity_id UUID NOT NULL REFERENCES activities(id) ON DELETE CASCADE,
    rule_name VARCHAR(255) NOT NULL,
    condition_type VARCHAR(50) NOT NULL CHECK (condition_type IN ('consume_rate', 'daily_amount', 'remaining_days')),
    threshold_value DECIMAL(10, 2) NOT NULL,
    status VARCHAR(50) DEFAULT 'active' CHECK (status IN ('active', 'paused')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_alert_rules_activity_id ON alert_rules(activity_id);

-- Share configs table
CREATE TABLE share_configs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    activity_id UUID NOT NULL REFERENCES activities(id) ON DELETE CASCADE,
    share_token VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255),
    expires_at TIMESTAMP WITH TIME ZONE,
    permissions JSONB DEFAULT '{"view": true, "edit": false}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_share_configs_token ON share_configs(share_token);
CREATE INDEX idx_share_configs_activity_id ON share_configs(activity_id);

-- Chat history table
CREATE TABLE chat_history (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    activity_id UUID NOT NULL REFERENCES activities(id) ON DELETE CASCADE,
    user_message TEXT NOT NULL,
    ai_reply TEXT NOT NULL,
    context JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_chat_history_activity_id ON chat_history(activity_id);
CREATE INDEX idx_chat_history_created_at ON chat_history(created_at DESC);

-- Enable RLS and setup permissions
ALTER TABLE activities ENABLE ROW LEVEL SECURITY;
ALTER TABLE budget_daily ENABLE ROW LEVEL SECURITY;
ALTER TABLE coupon_types ENABLE ROW LEVEL SECURITY;
ALTER TABLE predictions ENABLE ROW LEVEL SECURITY;
ALTER TABLE alert_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE share_configs ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_history ENABLE ROW LEVEL SECURITY;

-- Grants for anon and authenticated
GRANT SELECT ON activities TO anon;
GRANT ALL PRIVILEGES ON activities TO authenticated;
GRANT SELECT ON budget_daily TO anon;
GRANT ALL PRIVILEGES ON budget_daily TO authenticated;
GRANT SELECT ON coupon_types TO anon;
GRANT ALL PRIVILEGES ON coupon_types TO authenticated;
GRANT SELECT ON predictions TO anon;
GRANT ALL PRIVILEGES ON predictions TO authenticated;
GRANT SELECT ON alert_rules TO anon;
GRANT ALL PRIVILEGES ON alert_rules TO authenticated;
GRANT SELECT ON share_configs TO anon;
GRANT ALL PRIVILEGES ON share_configs TO authenticated;
GRANT SELECT ON chat_history TO anon;
GRANT ALL PRIVILEGES ON chat_history TO authenticated;

-- Policies
CREATE POLICY "Allow anonymous read access" ON activities FOR SELECT TO anon USING (true);
CREATE POLICY "Allow authenticated full access" ON activities FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Allow anonymous read access" ON budget_daily FOR SELECT TO anon USING (true);
CREATE POLICY "Allow authenticated full access" ON budget_daily FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Allow anonymous read access" ON coupon_types FOR SELECT TO anon USING (true);
CREATE POLICY "Allow authenticated full access" ON coupon_types FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Allow anonymous read access" ON predictions FOR SELECT TO anon USING (true);
CREATE POLICY "Allow authenticated full access" ON predictions FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Allow anonymous read access" ON alert_rules FOR SELECT TO anon USING (true);
CREATE POLICY "Allow authenticated full access" ON alert_rules FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Allow anonymous read access" ON share_configs FOR SELECT TO anon USING (true);
CREATE POLICY "Allow authenticated full access" ON share_configs FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Allow anonymous read access" ON chat_history FOR SELECT TO anon USING (true);
CREATE POLICY "Allow authenticated full access" ON chat_history FOR ALL TO authenticated USING (true) WITH CHECK (true);
