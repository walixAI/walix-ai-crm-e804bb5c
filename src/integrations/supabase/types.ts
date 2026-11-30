export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      activities: {
        Row: {
          agent_id: string | null
          contact_id: string | null
          created_at: string
          deal_id: string | null
          description: string
          id: string
          metadata: Json
          occurred_at: string
          tenant_id: string
          type: Database["public"]["Enums"]["activity_type"]
          updated_at: string
        }
        Insert: {
          agent_id?: string | null
          contact_id?: string | null
          created_at?: string
          deal_id?: string | null
          description: string
          id?: string
          metadata?: Json
          occurred_at?: string
          tenant_id: string
          type: Database["public"]["Enums"]["activity_type"]
          updated_at?: string
        }
        Update: {
          agent_id?: string | null
          contact_id?: string | null
          created_at?: string
          deal_id?: string | null
          description?: string
          id?: string
          metadata?: Json
          occurred_at?: string
          tenant_id?: string
          type?: Database["public"]["Enums"]["activity_type"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "activities_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "activities_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "deals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "activities_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      activity_outcomes: {
        Row: {
          activity_kind: string | null
          created_at: string
          id: string
          is_active: boolean
          is_connection_result: boolean
          is_lost: boolean
          is_won: boolean
          label: string
          moves_to_stage_id: string | null
          pipeline_id: string | null
          position: number
          requires_next_action: boolean
          stage_behavior: string
          stage_id: string | null
          tenant_id: string
          updated_at: string
        }
        Insert: {
          activity_kind?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          is_connection_result?: boolean
          is_lost?: boolean
          is_won?: boolean
          label: string
          moves_to_stage_id?: string | null
          pipeline_id?: string | null
          position?: number
          requires_next_action?: boolean
          stage_behavior?: string
          stage_id?: string | null
          tenant_id: string
          updated_at?: string
        }
        Update: {
          activity_kind?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          is_connection_result?: boolean
          is_lost?: boolean
          is_won?: boolean
          label?: string
          moves_to_stage_id?: string | null
          pipeline_id?: string | null
          position?: number
          requires_next_action?: boolean
          stage_behavior?: string
          stage_id?: string | null
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "activity_outcomes_moves_to_stage_id_fkey"
            columns: ["moves_to_stage_id"]
            isOneToOne: false
            referencedRelation: "pipeline_stages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "activity_outcomes_pipeline_id_fkey"
            columns: ["pipeline_id"]
            isOneToOne: false
            referencedRelation: "pipelines"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "activity_outcomes_stage_id_fkey"
            columns: ["stage_id"]
            isOneToOne: false
            referencedRelation: "pipeline_stages"
            referencedColumns: ["id"]
          },
        ]
      }
      agent_status_current: {
        Row: {
          kind: string
          last_seen_at: string
          reason_id: string | null
          reason_name: string
          set_by: string | null
          since: string
          tenant_id: string
          user_id: string
        }
        Insert: {
          kind?: string
          last_seen_at?: string
          reason_id?: string | null
          reason_name?: string
          set_by?: string | null
          since?: string
          tenant_id: string
          user_id: string
        }
        Update: {
          kind?: string
          last_seen_at?: string
          reason_id?: string | null
          reason_name?: string
          set_by?: string | null
          since?: string
          tenant_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "agent_status_current_reason_id_fkey"
            columns: ["reason_id"]
            isOneToOne: false
            referencedRelation: "agent_status_reasons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agent_status_current_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      agent_status_log: {
        Row: {
          created_at: string
          end_cause: string | null
          ended_at: string | null
          ended_by: string | null
          id: string
          kind: string
          reason_id: string | null
          reason_name: string
          set_by: string | null
          started_at: string
          tenant_id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          end_cause?: string | null
          ended_at?: string | null
          ended_by?: string | null
          id?: string
          kind: string
          reason_id?: string | null
          reason_name: string
          set_by?: string | null
          started_at: string
          tenant_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          end_cause?: string | null
          ended_at?: string | null
          ended_by?: string | null
          id?: string
          kind?: string
          reason_id?: string | null
          reason_name?: string
          set_by?: string | null
          started_at?: string
          tenant_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "agent_status_log_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      agent_status_reasons: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          kind: string
          max_minutes: number | null
          name: string
          productive: boolean
          sort_order: number
          tenant_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          kind: string
          max_minutes?: number | null
          name: string
          productive?: boolean
          sort_order?: number
          tenant_id: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          kind?: string
          max_minutes?: number | null
          name?: string
          productive?: boolean
          sort_order?: number
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "agent_status_reasons_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_agent_runs: {
        Row: {
          actions_taken: number
          agent_id: string
          completed_at: string | null
          entities_processed: number
          error_message: string | null
          id: string
          run_log: Json
          started_at: string
          status: string
          suggestions_created: number
          tenant_id: string
        }
        Insert: {
          actions_taken?: number
          agent_id: string
          completed_at?: string | null
          entities_processed?: number
          error_message?: string | null
          id?: string
          run_log?: Json
          started_at?: string
          status?: string
          suggestions_created?: number
          tenant_id: string
        }
        Update: {
          actions_taken?: number
          agent_id?: string
          completed_at?: string | null
          entities_processed?: number
          error_message?: string | null
          id?: string
          run_log?: Json
          started_at?: string
          status?: string
          suggestions_created?: number
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_agent_runs_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "ai_agents"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_agents: {
        Row: {
          actions_taken_today: number
          agent_type: string
          allowed_tools: string[]
          config: Json
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          last_run_at: string | null
          last_run_status: string | null
          max_actions_per_run: number
          model: string
          name: string
          next_run_at: string | null
          schedule: string
          system_prompt: string
          tenant_id: string
          updated_at: string
        }
        Insert: {
          actions_taken_today?: number
          agent_type: string
          allowed_tools?: string[]
          config?: Json
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          last_run_at?: string | null
          last_run_status?: string | null
          max_actions_per_run?: number
          model?: string
          name: string
          next_run_at?: string | null
          schedule: string
          system_prompt: string
          tenant_id: string
          updated_at?: string
        }
        Update: {
          actions_taken_today?: number
          agent_type?: string
          allowed_tools?: string[]
          config?: Json
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          last_run_at?: string | null
          last_run_status?: string | null
          max_actions_per_run?: number
          model?: string
          name?: string
          next_run_at?: string | null
          schedule?: string
          system_prompt?: string
          tenant_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      ai_conversation_history: {
        Row: {
          content: string
          context_snapshot: Json
          created_at: string
          id: string
          role: string
          session_id: string
          tenant_id: string
          tool_calls: Json
          user_id: string
        }
        Insert: {
          content: string
          context_snapshot?: Json
          created_at?: string
          id?: string
          role: string
          session_id: string
          tenant_id: string
          tool_calls?: Json
          user_id: string
        }
        Update: {
          content?: string
          context_snapshot?: Json
          created_at?: string
          id?: string
          role?: string
          session_id?: string
          tenant_id?: string
          tool_calls?: Json
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_conversation_history_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_draft_edits: {
        Row: {
          char_delta: number
          contact_id: string | null
          conversation_id: string | null
          created_at: string
          edited: string
          id: string
          message_id: string | null
          original: string
          tenant_id: string
          user_id: string
        }
        Insert: {
          char_delta?: number
          contact_id?: string | null
          conversation_id?: string | null
          created_at?: string
          edited: string
          id?: string
          message_id?: string | null
          original: string
          tenant_id: string
          user_id: string
        }
        Update: {
          char_delta?: number
          contact_id?: string | null
          conversation_id?: string | null
          created_at?: string
          edited?: string
          id?: string
          message_id?: string | null
          original?: string
          tenant_id?: string
          user_id?: string
        }
        Relationships: []
      }
      ai_entity_context: {
        Row: {
          context_summary: string
          created_at: string
          entity_id: string
          entity_type: string
          id: string
          key_facts: Json
          last_interaction: string | null
          sentiment: string
          tenant_id: string
          updated_at: string
          urgency_score: number
        }
        Insert: {
          context_summary?: string
          created_at?: string
          entity_id: string
          entity_type: string
          id?: string
          key_facts?: Json
          last_interaction?: string | null
          sentiment?: string
          tenant_id: string
          updated_at?: string
          urgency_score?: number
        }
        Update: {
          context_summary?: string
          created_at?: string
          entity_id?: string
          entity_type?: string
          id?: string
          key_facts?: Json
          last_interaction?: string | null
          sentiment?: string
          tenant_id?: string
          updated_at?: string
          urgency_score?: number
        }
        Relationships: [
          {
            foreignKeyName: "ai_entity_context_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_feedback: {
        Row: {
          answer: string
          comment: string | null
          created_at: string
          id: string
          prompt: string
          rating: number
          surface: string
          tenant_id: string | null
          user_id: string
        }
        Insert: {
          answer: string
          comment?: string | null
          created_at?: string
          id?: string
          prompt: string
          rating: number
          surface?: string
          tenant_id?: string | null
          user_id: string
        }
        Update: {
          answer?: string
          comment?: string | null
          created_at?: string
          id?: string
          prompt?: string
          rating?: number
          surface?: string
          tenant_id?: string | null
          user_id?: string
        }
        Relationships: []
      }
      ai_memory_events: {
        Row: {
          actor_id: string | null
          created_at: string
          entity_id: string
          entity_type: string
          event_data: Json
          event_type: string
          id: string
          tenant_id: string
        }
        Insert: {
          actor_id?: string | null
          created_at?: string
          entity_id: string
          entity_type: string
          event_data?: Json
          event_type: string
          id?: string
          tenant_id: string
        }
        Update: {
          actor_id?: string | null
          created_at?: string
          entity_id?: string
          entity_type?: string
          event_data?: Json
          event_type?: string
          id?: string
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_memory_events_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_model_catalog: {
        Row: {
          commercial_name: string
          created_at: string
          credit_factor: number
          id: string
          is_active: boolean
          model_id: string
          sort_order: number
          updated_at: string
          vendor: string
        }
        Insert: {
          commercial_name: string
          created_at?: string
          credit_factor?: number
          id?: string
          is_active?: boolean
          model_id: string
          sort_order?: number
          updated_at?: string
          vendor: string
        }
        Update: {
          commercial_name?: string
          created_at?: string
          credit_factor?: number
          id?: string
          is_active?: boolean
          model_id?: string
          sort_order?: number
          updated_at?: string
          vendor?: string
        }
        Relationships: []
      }
      ai_model_change_requests: {
        Row: {
          created_at: string
          id: string
          reason: string | null
          requested_by: string | null
          requested_model: string | null
          requested_vendor: string
          review_note: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          tenant_id: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          id?: string
          reason?: string | null
          requested_by?: string | null
          requested_model?: string | null
          requested_vendor: string
          review_note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          tenant_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          reason?: string | null
          requested_by?: string | null
          requested_model?: string | null
          requested_vendor?: string
          review_note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_model_change_requests_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_outcome_feedback: {
        Row: {
          action_taken: string
          context_at_action: Json
          created_at: string
          days_to_outcome: number | null
          entity_id: string
          entity_type: string
          id: string
          outcome: string | null
          outcome_value: number
          suggestion_id: string | null
          tenant_id: string
        }
        Insert: {
          action_taken: string
          context_at_action?: Json
          created_at?: string
          days_to_outcome?: number | null
          entity_id: string
          entity_type: string
          id?: string
          outcome?: string | null
          outcome_value?: number
          suggestion_id?: string | null
          tenant_id: string
        }
        Update: {
          action_taken?: string
          context_at_action?: Json
          created_at?: string
          days_to_outcome?: number | null
          entity_id?: string
          entity_type?: string
          id?: string
          outcome?: string | null
          outcome_value?: number
          suggestion_id?: string | null
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_outcome_feedback_suggestion_id_fkey"
            columns: ["suggestion_id"]
            isOneToOne: false
            referencedRelation: "ai_proactive_suggestions"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_proactive_suggestions: {
        Row: {
          acted_on: boolean
          action_payload: Json
          action_type: string | null
          created_at: string
          dismissed: boolean
          entity_id: string | null
          entity_type: string | null
          expires_at: string
          id: string
          priority: number
          shown_at: string | null
          suggestion_text: string
          target_user_id: string | null
          tenant_id: string
        }
        Insert: {
          acted_on?: boolean
          action_payload?: Json
          action_type?: string | null
          created_at?: string
          dismissed?: boolean
          entity_id?: string | null
          entity_type?: string | null
          expires_at?: string
          id?: string
          priority?: number
          shown_at?: string | null
          suggestion_text: string
          target_user_id?: string | null
          tenant_id: string
        }
        Update: {
          acted_on?: boolean
          action_payload?: Json
          action_type?: string | null
          created_at?: string
          dismissed?: boolean
          entity_id?: string | null
          entity_type?: string | null
          expires_at?: string
          id?: string
          priority?: number
          shown_at?: string | null
          suggestion_text?: string
          target_user_id?: string | null
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_proactive_suggestions_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_suggestions: {
        Row: {
          contact_id: string | null
          created_at: string
          cta: string | null
          deal_id: string | null
          dismissed: boolean
          id: string
          kind: string | null
          tenant_id: string
          text: string
        }
        Insert: {
          contact_id?: string | null
          created_at?: string
          cta?: string | null
          deal_id?: string | null
          dismissed?: boolean
          id?: string
          kind?: string | null
          tenant_id: string
          text: string
        }
        Update: {
          contact_id?: string | null
          created_at?: string
          cta?: string | null
          deal_id?: string | null
          dismissed?: boolean
          id?: string
          kind?: string | null
          tenant_id?: string
          text?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_suggestions_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_suggestions_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_tenant_patterns: {
        Row: {
          confidence_score: number
          created_at: string
          id: string
          pattern_data: Json
          pattern_type: string
          sample_size: number
          tenant_id: string
          updated_at: string
        }
        Insert: {
          confidence_score?: number
          created_at?: string
          id?: string
          pattern_data?: Json
          pattern_type: string
          sample_size?: number
          tenant_id: string
          updated_at?: string
        }
        Update: {
          confidence_score?: number
          created_at?: string
          id?: string
          pattern_data?: Json
          pattern_type?: string
          sample_size?: number
          tenant_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      ai_usage_log: {
        Row: {
          actor_label: string | null
          agent_id: string | null
          created_at: string
          id: string
          input_tokens: number
          iterations: number
          model: string
          output_tokens: number
          surface: string
          tenant_id: string
          total_tokens: number
          user_id: string | null
        }
        Insert: {
          actor_label?: string | null
          agent_id?: string | null
          created_at?: string
          id?: string
          input_tokens?: number
          iterations?: number
          model: string
          output_tokens?: number
          surface: string
          tenant_id: string
          total_tokens?: number
          user_id?: string | null
        }
        Update: {
          actor_label?: string | null
          agent_id?: string | null
          created_at?: string
          id?: string
          input_tokens?: number
          iterations?: number
          model?: string
          output_tokens?: number
          surface?: string
          tenant_id?: string
          total_tokens?: number
          user_id?: string | null
        }
        Relationships: []
      }
      ai_user_profile: {
        Row: {
          allow_auto_tasks: boolean
          avg_response_time_hours: number | null
          best_close_day: string | null
          best_close_hour: number | null
          close_rate: number
          communication_style: string
          created_at: string
          custom_instructions: string
          improvement_areas: string[]
          notify_digest_9am: boolean
          notify_only_work_hours: boolean
          preferred_message_length: string
          strengths: string[]
          tenant_id: string
          top_performing_stage: string | null
          total_deals_closed: number
          total_deals_lost: number
          updated_at: string
          user_id: string
          weekly_coaching_report: boolean
        }
        Insert: {
          allow_auto_tasks?: boolean
          avg_response_time_hours?: number | null
          best_close_day?: string | null
          best_close_hour?: number | null
          close_rate?: number
          communication_style?: string
          created_at?: string
          custom_instructions?: string
          improvement_areas?: string[]
          notify_digest_9am?: boolean
          notify_only_work_hours?: boolean
          preferred_message_length?: string
          strengths?: string[]
          tenant_id: string
          top_performing_stage?: string | null
          total_deals_closed?: number
          total_deals_lost?: number
          updated_at?: string
          user_id: string
          weekly_coaching_report?: boolean
        }
        Update: {
          allow_auto_tasks?: boolean
          avg_response_time_hours?: number | null
          best_close_day?: string | null
          best_close_hour?: number | null
          close_rate?: number
          communication_style?: string
          created_at?: string
          custom_instructions?: string
          improvement_areas?: string[]
          notify_digest_9am?: boolean
          notify_only_work_hours?: boolean
          preferred_message_length?: string
          strengths?: string[]
          tenant_id?: string
          top_performing_stage?: string | null
          total_deals_closed?: number
          total_deals_lost?: number
          updated_at?: string
          user_id?: string
          weekly_coaching_report?: boolean
        }
        Relationships: []
      }
      audit_log: {
        Row: {
          action: string
          actor_email: string | null
          actor_id: string | null
          created_at: string
          id: string
          metadata: Json | null
          target_id: string | null
          target_type: string | null
          tenant_id: string | null
        }
        Insert: {
          action: string
          actor_email?: string | null
          actor_id?: string | null
          created_at?: string
          id?: string
          metadata?: Json | null
          target_id?: string | null
          target_type?: string | null
          tenant_id?: string | null
        }
        Update: {
          action?: string
          actor_email?: string | null
          actor_id?: string | null
          created_at?: string
          id?: string
          metadata?: Json | null
          target_id?: string | null
          target_type?: string | null
          tenant_id?: string | null
        }
        Relationships: []
      }
      automation_runs: {
        Row: {
          automation_id: string
          created_at: string
          entity_id: string | null
          entity_type: string | null
          error_message: string | null
          id: string
          mode: string
          payload: Json | null
          status: string
          tenant_id: string
        }
        Insert: {
          automation_id: string
          created_at?: string
          entity_id?: string | null
          entity_type?: string | null
          error_message?: string | null
          id?: string
          mode?: string
          payload?: Json | null
          status: string
          tenant_id: string
        }
        Update: {
          automation_id?: string
          created_at?: string
          entity_id?: string | null
          entity_type?: string | null
          error_message?: string | null
          id?: string
          mode?: string
          payload?: Json | null
          status?: string
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "automation_runs_automation_id_fkey"
            columns: ["automation_id"]
            isOneToOne: false
            referencedRelation: "automations"
            referencedColumns: ["id"]
          },
        ]
      }
      automations: {
        Row: {
          actions: Json
          conditions: Json
          created_at: string
          created_by: string | null
          description: string | null
          enabled: boolean
          error_count: number
          icon: string
          id: string
          is_draft: boolean
          last_error: string | null
          last_run_at: string | null
          name: string
          run_count: number
          tenant_id: string
          trigger_config: Json
          trigger_type: string
          updated_at: string
        }
        Insert: {
          actions?: Json
          conditions?: Json
          created_at?: string
          created_by?: string | null
          description?: string | null
          enabled?: boolean
          error_count?: number
          icon?: string
          id?: string
          is_draft?: boolean
          last_error?: string | null
          last_run_at?: string | null
          name: string
          run_count?: number
          tenant_id: string
          trigger_config?: Json
          trigger_type: string
          updated_at?: string
        }
        Update: {
          actions?: Json
          conditions?: Json
          created_at?: string
          created_by?: string | null
          description?: string | null
          enabled?: boolean
          error_count?: number
          icon?: string
          id?: string
          is_draft?: boolean
          last_error?: string | null
          last_run_at?: string | null
          name?: string
          run_count?: number
          tenant_id?: string
          trigger_config?: Json
          trigger_type?: string
          updated_at?: string
        }
        Relationships: []
      }
      bulk_edit_operations: {
        Row: {
          applied_at: string | null
          applied_count: number
          changes: Json
          confirm_code: string
          created_at: string
          entity: string
          expires_at: string
          filters: Json
          id: string
          matched_count: number
          requested_by: string
          reverted_at: string | null
          snapshot: Json | null
          status: string
          summary: string | null
          target_ids: string[]
          tenant_id: string
          updated_at: string
        }
        Insert: {
          applied_at?: string | null
          applied_count?: number
          changes?: Json
          confirm_code: string
          created_at?: string
          entity: string
          expires_at?: string
          filters?: Json
          id?: string
          matched_count?: number
          requested_by: string
          reverted_at?: string | null
          snapshot?: Json | null
          status?: string
          summary?: string | null
          target_ids?: string[]
          tenant_id: string
          updated_at?: string
        }
        Update: {
          applied_at?: string | null
          applied_count?: number
          changes?: Json
          confirm_code?: string
          created_at?: string
          entity?: string
          expires_at?: string
          filters?: Json
          id?: string
          matched_count?: number
          requested_by?: string
          reverted_at?: string | null
          snapshot?: Json | null
          status?: string
          summary?: string | null
          target_ids?: string[]
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "bulk_edit_operations_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      call_analysis_runs: {
        Row: {
          call_id: string
          created_at: string
          fingerprint: string
          finished_at: string | null
          id: string
          status: string
          tenant_id: string
        }
        Insert: {
          call_id: string
          created_at?: string
          fingerprint: string
          finished_at?: string | null
          id?: string
          status?: string
          tenant_id: string
        }
        Update: {
          call_id?: string
          created_at?: string
          fingerprint?: string
          finished_at?: string | null
          id?: string
          status?: string
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "call_analysis_runs_call_id_fkey"
            columns: ["call_id"]
            isOneToOne: false
            referencedRelation: "calls"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "call_analysis_runs_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      call_campaign_contacts: {
        Row: {
          attempts: number
          campaign_id: string
          contact_id: string
          created_at: string
          id: string
          last_call_id: string | null
          next_attempt_at: string | null
          status: string
          tenant_id: string
        }
        Insert: {
          attempts?: number
          campaign_id: string
          contact_id: string
          created_at?: string
          id?: string
          last_call_id?: string | null
          next_attempt_at?: string | null
          status?: string
          tenant_id: string
        }
        Update: {
          attempts?: number
          campaign_id?: string
          contact_id?: string
          created_at?: string
          id?: string
          last_call_id?: string | null
          next_attempt_at?: string | null
          status?: string
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "call_campaign_contacts_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "call_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "call_campaign_contacts_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "call_campaign_contacts_last_call_id_fkey"
            columns: ["last_call_id"]
            isOneToOne: false
            referencedRelation: "calls"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "call_campaign_contacts_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      call_campaigns: {
        Row: {
          channel_id: string | null
          created_at: string
          created_by: string | null
          id: string
          name: string
          redial_rules: Json
          schedule: Json
          status: string
          tenant_id: string
          updated_at: string
        }
        Insert: {
          channel_id?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          name: string
          redial_rules?: Json
          schedule?: Json
          status?: string
          tenant_id: string
          updated_at?: string
        }
        Update: {
          channel_id?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          name?: string
          redial_rules?: Json
          schedule?: Json
          status?: string
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "call_campaigns_channel_id_fkey"
            columns: ["channel_id"]
            isOneToOne: false
            referencedRelation: "call_channels"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "call_campaigns_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      call_channels: {
        Row: {
          created_at: string
          created_by: string | null
          credentials_configured: boolean | null
          credentials_encrypted: string | null
          id: string
          name: string
          pbx_config: Json
          phone_number: string | null
          provider: string
          record_calls: boolean
          recording_notice: string | null
          redial_rules: Json
          status: string
          tenant_id: string
          updated_at: string
          webhook_token: string | null
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          credentials_configured?: boolean | null
          credentials_encrypted?: string | null
          id?: string
          name: string
          pbx_config?: Json
          phone_number?: string | null
          provider?: string
          record_calls?: boolean
          recording_notice?: string | null
          redial_rules?: Json
          status?: string
          tenant_id: string
          updated_at?: string
          webhook_token?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          credentials_configured?: boolean | null
          credentials_encrypted?: string | null
          id?: string
          name?: string
          pbx_config?: Json
          phone_number?: string | null
          provider?: string
          record_calls?: boolean
          recording_notice?: string | null
          redial_rules?: Json
          status?: string
          tenant_id?: string
          updated_at?: string
          webhook_token?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "call_channels_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      calls: {
        Row: {
          ai_suggestions: Json | null
          ai_summary: string | null
          answered_at: string | null
          campaign_id: string | null
          channel_id: string | null
          contact_id: string | null
          created_at: string
          deal_id: string | null
          direction: string
          duration_seconds: number | null
          ended_at: string | null
          from_number: string | null
          hangup_at: string | null
          hangup_by: string | null
          id: string
          metadata: Json
          notes: string | null
          outcome: string | null
          provider_call_id: string | null
          recording_url: string | null
          started_at: string | null
          status: string
          tenant_id: string
          to_number: string
          transcript: string | null
          updated_at: string
          user_id: string | null
        }
        Insert: {
          ai_suggestions?: Json | null
          ai_summary?: string | null
          answered_at?: string | null
          campaign_id?: string | null
          channel_id?: string | null
          contact_id?: string | null
          created_at?: string
          deal_id?: string | null
          direction?: string
          duration_seconds?: number | null
          ended_at?: string | null
          from_number?: string | null
          hangup_at?: string | null
          hangup_by?: string | null
          id?: string
          metadata?: Json
          notes?: string | null
          outcome?: string | null
          provider_call_id?: string | null
          recording_url?: string | null
          started_at?: string | null
          status?: string
          tenant_id: string
          to_number: string
          transcript?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          ai_suggestions?: Json | null
          ai_summary?: string | null
          answered_at?: string | null
          campaign_id?: string | null
          channel_id?: string | null
          contact_id?: string | null
          created_at?: string
          deal_id?: string | null
          direction?: string
          duration_seconds?: number | null
          ended_at?: string | null
          from_number?: string | null
          hangup_at?: string | null
          hangup_by?: string | null
          id?: string
          metadata?: Json
          notes?: string | null
          outcome?: string | null
          provider_call_id?: string | null
          recording_url?: string | null
          started_at?: string | null
          status?: string
          tenant_id?: string
          to_number?: string
          transcript?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "calls_channel_id_fkey"
            columns: ["channel_id"]
            isOneToOne: false
            referencedRelation: "call_channels"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calls_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calls_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "deals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calls_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      companies: {
        Row: {
          address: string | null
          created_at: string
          email: string | null
          id: string
          industry: string | null
          name: string
          notes: string | null
          owner_id: string | null
          phone: string | null
          size: string | null
          tenant_id: string
          updated_at: string
          website: string | null
        }
        Insert: {
          address?: string | null
          created_at?: string
          email?: string | null
          id?: string
          industry?: string | null
          name: string
          notes?: string | null
          owner_id?: string | null
          phone?: string | null
          size?: string | null
          tenant_id: string
          updated_at?: string
          website?: string | null
        }
        Update: {
          address?: string | null
          created_at?: string
          email?: string | null
          id?: string
          industry?: string | null
          name?: string
          notes?: string | null
          owner_id?: string | null
          phone?: string | null
          size?: string | null
          tenant_id?: string
          updated_at?: string
          website?: string | null
        }
        Relationships: []
      }
      contact_ai_suggestion_cache: {
        Row: {
          contact_id: string
          fingerprint: string
          suggestions: Json
          tenant_id: string
          updated_at: string
        }
        Insert: {
          contact_id: string
          fingerprint: string
          suggestions?: Json
          tenant_id: string
          updated_at?: string
        }
        Update: {
          contact_id?: string
          fingerprint?: string
          suggestions?: Json
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "contact_ai_suggestion_cache_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: true
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      contact_attribution: {
        Row: {
          ad_campaign_name: string | null
          ad_group_name: string | null
          ad_name: string | null
          browser: string | null
          city: string | null
          contact_id: string
          country: string | null
          created_at: string
          device_type: string | null
          extra: Json
          fbclid: string | null
          ga_channel: string | null
          gbraid: string | null
          gclid: string | null
          google_adgroup_id: string | null
          google_adposition: string | null
          google_campaign_id: string | null
          google_creative_id: string | null
          google_device: string | null
          google_devicemodel: string | null
          google_feed_item_id: string | null
          google_keyword: string | null
          google_loc_interest: string | null
          google_loc_physical: string | null
          google_matchtype: string | null
          google_network: string | null
          google_placement: string | null
          google_target_id: string | null
          id: string
          ip_address: string | null
          landing_path: string | null
          landing_url: string | null
          language: string | null
          meta_ad_id: string | null
          meta_adset_id: string | null
          meta_campaign_id: string | null
          meta_created_time: string | null
          meta_form_id: string | null
          meta_form_name: string | null
          meta_is_organic: boolean | null
          meta_lead_id: string | null
          meta_page_id: string | null
          meta_placement: string | null
          meta_platform: string | null
          meta_site_source: string | null
          msclkid: string | null
          os: string | null
          postal_code: string | null
          referrer: string | null
          region: string | null
          source_kind: string | null
          tenant_id: string
          timezone: string | null
          touch_count: number
          touch_type: string
          touched_at: string
          updated_at: string
          user_agent: string | null
          utm_adgroup: string | null
          utm_campaign: string | null
          utm_content: string | null
          utm_id: string | null
          utm_medium: string | null
          utm_source: string | null
          utm_term: string | null
          wbraid: string | null
        }
        Insert: {
          ad_campaign_name?: string | null
          ad_group_name?: string | null
          ad_name?: string | null
          browser?: string | null
          city?: string | null
          contact_id: string
          country?: string | null
          created_at?: string
          device_type?: string | null
          extra?: Json
          fbclid?: string | null
          ga_channel?: string | null
          gbraid?: string | null
          gclid?: string | null
          google_adgroup_id?: string | null
          google_adposition?: string | null
          google_campaign_id?: string | null
          google_creative_id?: string | null
          google_device?: string | null
          google_devicemodel?: string | null
          google_feed_item_id?: string | null
          google_keyword?: string | null
          google_loc_interest?: string | null
          google_loc_physical?: string | null
          google_matchtype?: string | null
          google_network?: string | null
          google_placement?: string | null
          google_target_id?: string | null
          id?: string
          ip_address?: string | null
          landing_path?: string | null
          landing_url?: string | null
          language?: string | null
          meta_ad_id?: string | null
          meta_adset_id?: string | null
          meta_campaign_id?: string | null
          meta_created_time?: string | null
          meta_form_id?: string | null
          meta_form_name?: string | null
          meta_is_organic?: boolean | null
          meta_lead_id?: string | null
          meta_page_id?: string | null
          meta_placement?: string | null
          meta_platform?: string | null
          meta_site_source?: string | null
          msclkid?: string | null
          os?: string | null
          postal_code?: string | null
          referrer?: string | null
          region?: string | null
          source_kind?: string | null
          tenant_id: string
          timezone?: string | null
          touch_count?: number
          touch_type?: string
          touched_at?: string
          updated_at?: string
          user_agent?: string | null
          utm_adgroup?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_id?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          wbraid?: string | null
        }
        Update: {
          ad_campaign_name?: string | null
          ad_group_name?: string | null
          ad_name?: string | null
          browser?: string | null
          city?: string | null
          contact_id?: string
          country?: string | null
          created_at?: string
          device_type?: string | null
          extra?: Json
          fbclid?: string | null
          ga_channel?: string | null
          gbraid?: string | null
          gclid?: string | null
          google_adgroup_id?: string | null
          google_adposition?: string | null
          google_campaign_id?: string | null
          google_creative_id?: string | null
          google_device?: string | null
          google_devicemodel?: string | null
          google_feed_item_id?: string | null
          google_keyword?: string | null
          google_loc_interest?: string | null
          google_loc_physical?: string | null
          google_matchtype?: string | null
          google_network?: string | null
          google_placement?: string | null
          google_target_id?: string | null
          id?: string
          ip_address?: string | null
          landing_path?: string | null
          landing_url?: string | null
          language?: string | null
          meta_ad_id?: string | null
          meta_adset_id?: string | null
          meta_campaign_id?: string | null
          meta_created_time?: string | null
          meta_form_id?: string | null
          meta_form_name?: string | null
          meta_is_organic?: boolean | null
          meta_lead_id?: string | null
          meta_page_id?: string | null
          meta_placement?: string | null
          meta_platform?: string | null
          meta_site_source?: string | null
          msclkid?: string | null
          os?: string | null
          postal_code?: string | null
          referrer?: string | null
          region?: string | null
          source_kind?: string | null
          tenant_id?: string
          timezone?: string | null
          touch_count?: number
          touch_type?: string
          touched_at?: string
          updated_at?: string
          user_agent?: string | null
          utm_adgroup?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_id?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          wbraid?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "contact_attribution_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contact_attribution_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      contact_custom_fields: {
        Row: {
          created_at: string
          field_type: string
          id: string
          is_active: boolean
          key: string
          label: string
          placeholder: string | null
          position: number
          show_in_list: boolean
          tenant_id: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          field_type?: string
          id?: string
          is_active?: boolean
          key: string
          label: string
          placeholder?: string | null
          position?: number
          show_in_list?: boolean
          tenant_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          field_type?: string
          id?: string
          is_active?: boolean
          key?: string
          label?: string
          placeholder?: string | null
          position?: number
          show_in_list?: boolean
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "contact_custom_fields_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      contact_sources: {
        Row: {
          created_at: string
          icon: string | null
          id: string
          name: string
          position: number
          tenant_id: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          icon?: string | null
          id?: string
          name: string
          position?: number
          tenant_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          icon?: string | null
          id?: string
          name?: string
          position?: number
          tenant_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      contact_tags: {
        Row: {
          created_at: string
          family: Database["public"]["Enums"]["tag_family"]
          icon: string | null
          id: string
          name: string
          tenant_id: string
        }
        Insert: {
          created_at?: string
          family?: Database["public"]["Enums"]["tag_family"]
          icon?: string | null
          id?: string
          name: string
          tenant_id: string
        }
        Update: {
          created_at?: string
          family?: Database["public"]["Enums"]["tag_family"]
          icon?: string | null
          id?: string
          name?: string
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "contact_tags_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      contacts: {
        Row: {
          address: string | null
          avatar_color: string | null
          company: string | null
          company_id: string | null
          created_at: string
          custom_fields: Json
          email: string | null
          id: string
          last_activity_at: string | null
          last_name: string | null
          name: string
          notes: string | null
          owner_id: string | null
          phone: string | null
          phone_alt: string | null
          position: string | null
          source: string
          source_id: string | null
          status: Database["public"]["Enums"]["contact_lifecycle"]
          status_locked_until: string | null
          status_proposed: string | null
          status_proposed_at: string | null
          status_proposed_reason: string | null
          status_set_manually_at: string | null
          tags: string[]
          tenant_id: string
          updated_at: string
          wa_consent_at: string | null
          wa_consent_source: string | null
          wa_opt_out_at: string | null
          wa_opt_out_reason: string | null
        }
        Insert: {
          address?: string | null
          avatar_color?: string | null
          company?: string | null
          company_id?: string | null
          created_at?: string
          custom_fields?: Json
          email?: string | null
          id?: string
          last_activity_at?: string | null
          last_name?: string | null
          name: string
          notes?: string | null
          owner_id?: string | null
          phone?: string | null
          phone_alt?: string | null
          position?: string | null
          source?: string
          source_id?: string | null
          status?: Database["public"]["Enums"]["contact_lifecycle"]
          status_locked_until?: string | null
          status_proposed?: string | null
          status_proposed_at?: string | null
          status_proposed_reason?: string | null
          status_set_manually_at?: string | null
          tags?: string[]
          tenant_id: string
          updated_at?: string
          wa_consent_at?: string | null
          wa_consent_source?: string | null
          wa_opt_out_at?: string | null
          wa_opt_out_reason?: string | null
        }
        Update: {
          address?: string | null
          avatar_color?: string | null
          company?: string | null
          company_id?: string | null
          created_at?: string
          custom_fields?: Json
          email?: string | null
          id?: string
          last_activity_at?: string | null
          last_name?: string | null
          name?: string
          notes?: string | null
          owner_id?: string | null
          phone?: string | null
          phone_alt?: string | null
          position?: string | null
          source?: string
          source_id?: string | null
          status?: Database["public"]["Enums"]["contact_lifecycle"]
          status_locked_until?: string | null
          status_proposed?: string | null
          status_proposed_at?: string | null
          status_proposed_reason?: string | null
          status_set_manually_at?: string | null
          tags?: string[]
          tenant_id?: string
          updated_at?: string
          wa_consent_at?: string | null
          wa_consent_source?: string | null
          wa_opt_out_at?: string | null
          wa_opt_out_reason?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "contacts_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      conversations: {
        Row: {
          assignee_id: string | null
          channel_id: string | null
          contact_id: string
          created_at: string
          deal_id: string | null
          id: string
          internal_notes: string | null
          last_message_at: string | null
          preview: string | null
          status: Database["public"]["Enums"]["conversation_status"]
          tenant_id: string
          unread_count: number
          updated_at: string
        }
        Insert: {
          assignee_id?: string | null
          channel_id?: string | null
          contact_id: string
          created_at?: string
          deal_id?: string | null
          id?: string
          internal_notes?: string | null
          last_message_at?: string | null
          preview?: string | null
          status?: Database["public"]["Enums"]["conversation_status"]
          tenant_id: string
          unread_count?: number
          updated_at?: string
        }
        Update: {
          assignee_id?: string | null
          channel_id?: string | null
          contact_id?: string
          created_at?: string
          deal_id?: string | null
          id?: string
          internal_notes?: string | null
          last_message_at?: string | null
          preview?: string | null
          status?: Database["public"]["Enums"]["conversation_status"]
          tenant_id?: string
          unread_count?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "conversations_channel_id_fkey"
            columns: ["channel_id"]
            isOneToOne: false
            referencedRelation: "platform_whatsapp_bot"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversations_channel_id_fkey"
            columns: ["channel_id"]
            isOneToOne: false
            referencedRelation: "whatsapp_channels"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversations_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversations_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      copilot_action_log: {
        Row: {
          capability_id: string | null
          created_at: string
          error_message: string | null
          id: string
          input: Json | null
          output: Json | null
          status: string
          step_index: number | null
          step_name: string | null
          tenant_id: string
          user_id: string | null
        }
        Insert: {
          capability_id?: string | null
          created_at?: string
          error_message?: string | null
          id?: string
          input?: Json | null
          output?: Json | null
          status?: string
          step_index?: number | null
          step_name?: string | null
          tenant_id: string
          user_id?: string | null
        }
        Update: {
          capability_id?: string | null
          created_at?: string
          error_message?: string | null
          id?: string
          input?: Json | null
          output?: Json | null
          status?: string
          step_index?: number | null
          step_name?: string | null
          tenant_id?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "copilot_action_log_capability_id_fkey"
            columns: ["capability_id"]
            isOneToOne: false
            referencedRelation: "copilot_capabilities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "copilot_action_log_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      copilot_capabilities: {
        Row: {
          channels: string[]
          created_at: string
          created_by: string | null
          daily_limit: number | null
          description: string | null
          id: string
          is_active: boolean
          kind: string
          name: string
          recipe_json: Json
          require_confirmation: boolean
          scope_roles: string[]
          scope_type: string
          scope_user_ids: string[]
          tenant_id: string
          trigger_phrases: string[]
          updated_at: string
        }
        Insert: {
          channels?: string[]
          created_at?: string
          created_by?: string | null
          daily_limit?: number | null
          description?: string | null
          id?: string
          is_active?: boolean
          kind?: string
          name: string
          recipe_json?: Json
          require_confirmation?: boolean
          scope_roles?: string[]
          scope_type?: string
          scope_user_ids?: string[]
          tenant_id: string
          trigger_phrases?: string[]
          updated_at?: string
        }
        Update: {
          channels?: string[]
          created_at?: string
          created_by?: string | null
          daily_limit?: number | null
          description?: string | null
          id?: string
          is_active?: boolean
          kind?: string
          name?: string
          recipe_json?: Json
          require_confirmation?: boolean
          scope_roles?: string[]
          scope_type?: string
          scope_user_ids?: string[]
          tenant_id?: string
          trigger_phrases?: string[]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "copilot_capabilities_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      credit_packs: {
        Row: {
          code: string
          created_at: string
          credits: number
          id: string
          is_active: boolean
          kind: string
          name: string
          price: number
          sort_order: number
          updated_at: string
        }
        Insert: {
          code: string
          created_at?: string
          credits: number
          id?: string
          is_active?: boolean
          kind: string
          name: string
          price: number
          sort_order?: number
          updated_at?: string
        }
        Update: {
          code?: string
          created_at?: string
          credits?: number
          id?: string
          is_active?: boolean
          kind?: string
          name?: string
          price?: number
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      dashboard_layouts: {
        Row: {
          created_at: string
          id: string
          items: Json
          scope: string
          surface: string
          tenant_id: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          created_at?: string
          id?: string
          items?: Json
          scope: string
          surface: string
          tenant_id: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          items?: Json
          scope?: string
          surface?: string
          tenant_id?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "dashboard_layouts_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      dashboard_widgets: {
        Row: {
          config: Json
          created_at: string
          created_by: string | null
          default_position: number
          description: string | null
          id: string
          is_active: boolean
          is_mandatory: boolean
          key: string
          kind: string
          min_role: string
          name: string
          native_key: string | null
          surface: string
          tenant_id: string | null
          updated_at: string
        }
        Insert: {
          config?: Json
          created_at?: string
          created_by?: string | null
          default_position?: number
          description?: string | null
          id?: string
          is_active?: boolean
          is_mandatory?: boolean
          key: string
          kind: string
          min_role?: string
          name: string
          native_key?: string | null
          surface: string
          tenant_id?: string | null
          updated_at?: string
        }
        Update: {
          config?: Json
          created_at?: string
          created_by?: string | null
          default_position?: number
          description?: string | null
          id?: string
          is_active?: boolean
          is_mandatory?: boolean
          key?: string
          kind?: string
          min_role?: string
          name?: string
          native_key?: string | null
          surface?: string
          tenant_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "dashboard_widgets_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      deal_blockers: {
        Row: {
          created_at: string
          default_resolution_days: number
          description: string | null
          id: string
          is_active: boolean
          label: string
          position: number
          tenant_id: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          default_resolution_days?: number
          description?: string | null
          id?: string
          is_active?: boolean
          label: string
          position?: number
          tenant_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          default_resolution_days?: number
          description?: string | null
          id?: string
          is_active?: boolean
          label?: string
          position?: number
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "deal_blockers_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      deal_loss_reasons: {
        Row: {
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          label: string
          position: number
          tenant_id: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          label: string
          position?: number
          tenant_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          label?: string
          position?: number
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "deal_loss_reasons_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      deal_stage_history: {
        Row: {
          changed_at: string
          changed_by: string | null
          deal_id: string
          from_stage_id: string | null
          from_stage_name: string | null
          id: string
          metadata: Json | null
          tenant_id: string
          to_stage_id: string | null
          to_stage_name: string | null
        }
        Insert: {
          changed_at?: string
          changed_by?: string | null
          deal_id: string
          from_stage_id?: string | null
          from_stage_name?: string | null
          id?: string
          metadata?: Json | null
          tenant_id: string
          to_stage_id?: string | null
          to_stage_name?: string | null
        }
        Update: {
          changed_at?: string
          changed_by?: string | null
          deal_id?: string
          from_stage_id?: string | null
          from_stage_name?: string | null
          id?: string
          metadata?: Json | null
          tenant_id?: string
          to_stage_id?: string | null
          to_stage_name?: string | null
        }
        Relationships: []
      }
      deal_types: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          key: string
          label: string
          position: number
          tenant_id: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          key: string
          label: string
          position?: number
          tenant_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          key?: string
          label?: string
          position?: number
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "deal_types_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      deals: {
        Row: {
          amount: number
          amount_paid: number | null
          attribution_id: string | null
          blocker_expected_at: string | null
          blocker_note: string | null
          blocker_set_at: string | null
          contact_id: string | null
          cost_amount: number | null
          created_at: string
          current_blocker_id: string | null
          deal_type: string | null
          equipment_brand: string | null
          equipment_model: string | null
          expected_close_date: string | null
          id: string
          is_lost: boolean
          is_won: boolean
          last_inbound_at: string | null
          last_known_blocker_id: string | null
          loss_reason_id: string | null
          lost_at: string | null
          lost_comment: string | null
          lost_reason: string | null
          name: string
          no_response_since: string | null
          notes: string | null
          owner_id: string | null
          payment_status: string | null
          probability: number
          product_category_id: string | null
          profile_auto_amount: number | null
          profile_auto_name: string | null
          scheduled_at: string | null
          service_frequency_months: number | null
          service_type: string | null
          source: string
          stage_id: string | null
          stage_name: string | null
          tenant_id: string
          updated_at: string
          won_at: string | null
        }
        Insert: {
          amount?: number
          amount_paid?: number | null
          attribution_id?: string | null
          blocker_expected_at?: string | null
          blocker_note?: string | null
          blocker_set_at?: string | null
          contact_id?: string | null
          cost_amount?: number | null
          created_at?: string
          current_blocker_id?: string | null
          deal_type?: string | null
          equipment_brand?: string | null
          equipment_model?: string | null
          expected_close_date?: string | null
          id?: string
          is_lost?: boolean
          is_won?: boolean
          last_inbound_at?: string | null
          last_known_blocker_id?: string | null
          loss_reason_id?: string | null
          lost_at?: string | null
          lost_comment?: string | null
          lost_reason?: string | null
          name: string
          no_response_since?: string | null
          notes?: string | null
          owner_id?: string | null
          payment_status?: string | null
          probability?: number
          product_category_id?: string | null
          profile_auto_amount?: number | null
          profile_auto_name?: string | null
          scheduled_at?: string | null
          service_frequency_months?: number | null
          service_type?: string | null
          source?: string
          stage_id?: string | null
          stage_name?: string | null
          tenant_id: string
          updated_at?: string
          won_at?: string | null
        }
        Update: {
          amount?: number
          amount_paid?: number | null
          attribution_id?: string | null
          blocker_expected_at?: string | null
          blocker_note?: string | null
          blocker_set_at?: string | null
          contact_id?: string | null
          cost_amount?: number | null
          created_at?: string
          current_blocker_id?: string | null
          deal_type?: string | null
          equipment_brand?: string | null
          equipment_model?: string | null
          expected_close_date?: string | null
          id?: string
          is_lost?: boolean
          is_won?: boolean
          last_inbound_at?: string | null
          last_known_blocker_id?: string | null
          loss_reason_id?: string | null
          lost_at?: string | null
          lost_comment?: string | null
          lost_reason?: string | null
          name?: string
          no_response_since?: string | null
          notes?: string | null
          owner_id?: string | null
          payment_status?: string | null
          probability?: number
          product_category_id?: string | null
          profile_auto_amount?: number | null
          profile_auto_name?: string | null
          scheduled_at?: string | null
          service_frequency_months?: number | null
          service_type?: string | null
          source?: string
          stage_id?: string | null
          stage_name?: string | null
          tenant_id?: string
          updated_at?: string
          won_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "deals_attribution_id_fkey"
            columns: ["attribution_id"]
            isOneToOne: false
            referencedRelation: "contact_attribution"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deals_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deals_current_blocker_id_fkey"
            columns: ["current_blocker_id"]
            isOneToOne: false
            referencedRelation: "deal_blockers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deals_last_known_blocker_id_fkey"
            columns: ["last_known_blocker_id"]
            isOneToOne: false
            referencedRelation: "deal_blockers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deals_loss_reason_id_fkey"
            columns: ["loss_reason_id"]
            isOneToOne: false
            referencedRelation: "deal_loss_reasons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deals_product_category_id_fkey"
            columns: ["product_category_id"]
            isOneToOne: false
            referencedRelation: "product_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deals_stage_id_fkey"
            columns: ["stage_id"]
            isOneToOne: false
            referencedRelation: "pipeline_stages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deals_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      document_categories: {
        Row: {
          advisor_can_attach: boolean
          agent_can_send: boolean
          created_at: string
          created_by: string | null
          id: string
          name: string
          position: number
          tenant_id: string
          updated_at: string
        }
        Insert: {
          advisor_can_attach?: boolean
          agent_can_send?: boolean
          created_at?: string
          created_by?: string | null
          id?: string
          name: string
          position?: number
          tenant_id?: string
          updated_at?: string
        }
        Update: {
          advisor_can_attach?: boolean
          agent_can_send?: boolean
          created_at?: string
          created_by?: string | null
          id?: string
          name?: string
          position?: number
          tenant_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      documents: {
        Row: {
          category_id: string
          created_at: string
          description: string | null
          id: string
          mime_type: string
          name: string
          size_bytes: number
          storage_path: string
          tenant_id: string
          updated_at: string
          uploaded_by: string | null
        }
        Insert: {
          category_id: string
          created_at?: string
          description?: string | null
          id?: string
          mime_type: string
          name: string
          size_bytes?: number
          storage_path: string
          tenant_id?: string
          updated_at?: string
          uploaded_by?: string | null
        }
        Update: {
          category_id?: string
          created_at?: string
          description?: string | null
          id?: string
          mime_type?: string
          name?: string
          size_bytes?: number
          storage_path?: string
          tenant_id?: string
          updated_at?: string
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "documents_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "document_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      email_accounts: {
        Row: {
          allowed_user_ids: string[]
          created_at: string
          created_by: string | null
          display_name: string | null
          email: string
          id: string
          imap_host: string | null
          imap_port: number | null
          imap_secure: boolean | null
          kind: string
          last_error: string | null
          last_sync_at: string | null
          owner_user_id: string | null
          provider: string
          secret_ciphertext: string | null
          signature: string | null
          smtp_host: string | null
          smtp_port: number | null
          smtp_secure: boolean | null
          status: string
          sync_cursor: string | null
          tenant_id: string
          updated_at: string
          username: string | null
        }
        Insert: {
          allowed_user_ids?: string[]
          created_at?: string
          created_by?: string | null
          display_name?: string | null
          email: string
          id?: string
          imap_host?: string | null
          imap_port?: number | null
          imap_secure?: boolean | null
          kind?: string
          last_error?: string | null
          last_sync_at?: string | null
          owner_user_id?: string | null
          provider: string
          secret_ciphertext?: string | null
          signature?: string | null
          smtp_host?: string | null
          smtp_port?: number | null
          smtp_secure?: boolean | null
          status?: string
          sync_cursor?: string | null
          tenant_id: string
          updated_at?: string
          username?: string | null
        }
        Update: {
          allowed_user_ids?: string[]
          created_at?: string
          created_by?: string | null
          display_name?: string | null
          email?: string
          id?: string
          imap_host?: string | null
          imap_port?: number | null
          imap_secure?: boolean | null
          kind?: string
          last_error?: string | null
          last_sync_at?: string | null
          owner_user_id?: string | null
          provider?: string
          secret_ciphertext?: string | null
          signature?: string | null
          smtp_host?: string | null
          smtp_port?: number | null
          smtp_secure?: boolean | null
          status?: string
          sync_cursor?: string | null
          tenant_id?: string
          updated_at?: string
          username?: string | null
        }
        Relationships: []
      }
      email_campaign_recipients: {
        Row: {
          campaign_id: string
          clicked_at: string | null
          contact_id: string | null
          created_at: string
          email: string
          error: string | null
          id: string
          opened_at: string | null
          provider_message_id: string | null
          sent_at: string | null
          status: string
          tenant_id: string
        }
        Insert: {
          campaign_id: string
          clicked_at?: string | null
          contact_id?: string | null
          created_at?: string
          email: string
          error?: string | null
          id?: string
          opened_at?: string | null
          provider_message_id?: string | null
          sent_at?: string | null
          status?: string
          tenant_id: string
        }
        Update: {
          campaign_id?: string
          clicked_at?: string | null
          contact_id?: string | null
          created_at?: string
          email?: string
          error?: string | null
          id?: string
          opened_at?: string | null
          provider_message_id?: string | null
          sent_at?: string | null
          status?: string
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "email_campaign_recipients_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "email_campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      email_campaigns: {
        Row: {
          body: string
          conditions: Json
          created_at: string
          created_by: string | null
          id: string
          name: string
          provider_id: string | null
          scheduled_at: string | null
          stats: Json
          status: string
          subject: string
          template_id: string | null
          tenant_id: string
          updated_at: string
        }
        Insert: {
          body?: string
          conditions?: Json
          created_at?: string
          created_by?: string | null
          id?: string
          name: string
          provider_id?: string | null
          scheduled_at?: string | null
          stats?: Json
          status?: string
          subject?: string
          template_id?: string | null
          tenant_id: string
          updated_at?: string
        }
        Update: {
          body?: string
          conditions?: Json
          created_at?: string
          created_by?: string | null
          id?: string
          name?: string
          provider_id?: string | null
          scheduled_at?: string | null
          stats?: Json
          status?: string
          subject?: string
          template_id?: string | null
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "email_campaigns_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "email_providers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "email_campaigns_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "email_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      email_messages: {
        Row: {
          account_id: string | null
          body_html: string | null
          body_text: string | null
          cc_emails: string[]
          created_at: string
          direction: string
          error: string | null
          from_email: string | null
          id: string
          in_reply_to: string | null
          message_id: string | null
          provider_message_id: string | null
          sent_at: string
          sent_by: string | null
          status: string
          subject: string | null
          tenant_id: string
          thread_id: string
          to_emails: string[]
        }
        Insert: {
          account_id?: string | null
          body_html?: string | null
          body_text?: string | null
          cc_emails?: string[]
          created_at?: string
          direction: string
          error?: string | null
          from_email?: string | null
          id?: string
          in_reply_to?: string | null
          message_id?: string | null
          provider_message_id?: string | null
          sent_at?: string
          sent_by?: string | null
          status?: string
          subject?: string | null
          tenant_id: string
          thread_id: string
          to_emails?: string[]
        }
        Update: {
          account_id?: string | null
          body_html?: string | null
          body_text?: string | null
          cc_emails?: string[]
          created_at?: string
          direction?: string
          error?: string | null
          from_email?: string | null
          id?: string
          in_reply_to?: string | null
          message_id?: string | null
          provider_message_id?: string | null
          sent_at?: string
          sent_by?: string | null
          status?: string
          subject?: string | null
          tenant_id?: string
          thread_id?: string
          to_emails?: string[]
        }
        Relationships: [
          {
            foreignKeyName: "email_messages_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "email_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "email_messages_thread_id_fkey"
            columns: ["thread_id"]
            isOneToOne: false
            referencedRelation: "email_threads"
            referencedColumns: ["id"]
          },
        ]
      }
      email_providers: {
        Row: {
          config: Json
          created_at: string
          from_email: string
          from_name: string | null
          id: string
          last_error: string | null
          name: string
          provider: string
          secret_ciphertext: string | null
          status: string
          tenant_id: string
          updated_at: string
        }
        Insert: {
          config?: Json
          created_at?: string
          from_email: string
          from_name?: string | null
          id?: string
          last_error?: string | null
          name: string
          provider: string
          secret_ciphertext?: string | null
          status?: string
          tenant_id: string
          updated_at?: string
        }
        Update: {
          config?: Json
          created_at?: string
          from_email?: string
          from_name?: string | null
          id?: string
          last_error?: string | null
          name?: string
          provider?: string
          secret_ciphertext?: string | null
          status?: string
          tenant_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_settings: {
        Row: {
          default_bulk_provider_id: string | null
          send_mode: string
          tenant_id: string
          updated_at: string
        }
        Insert: {
          default_bulk_provider_id?: string | null
          send_mode?: string
          tenant_id: string
          updated_at?: string
        }
        Update: {
          default_bulk_provider_id?: string | null
          send_mode?: string
          tenant_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      email_suppressions: {
        Row: {
          created_at: string
          email: string
          id: string
          reason: string
          tenant_id: string
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          reason?: string
          tenant_id: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          reason?: string
          tenant_id?: string
        }
        Relationships: []
      }
      email_templates: {
        Row: {
          body: string
          created_at: string
          created_by: string | null
          id: string
          name: string
          subject: string
          tenant_id: string
          updated_at: string
        }
        Insert: {
          body?: string
          created_at?: string
          created_by?: string | null
          id?: string
          name: string
          subject?: string
          tenant_id: string
          updated_at?: string
        }
        Update: {
          body?: string
          created_at?: string
          created_by?: string | null
          id?: string
          name?: string
          subject?: string
          tenant_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      email_threads: {
        Row: {
          account_id: string | null
          contact_id: string | null
          created_at: string
          deal_id: string | null
          id: string
          last_message_at: string
          last_snippet: string | null
          owner_id: string | null
          status: string
          subject: string | null
          tenant_id: string
          unread: boolean
        }
        Insert: {
          account_id?: string | null
          contact_id?: string | null
          created_at?: string
          deal_id?: string | null
          id?: string
          last_message_at?: string
          last_snippet?: string | null
          owner_id?: string | null
          status?: string
          subject?: string | null
          tenant_id: string
          unread?: boolean
        }
        Update: {
          account_id?: string | null
          contact_id?: string | null
          created_at?: string
          deal_id?: string | null
          id?: string
          last_message_at?: string
          last_snippet?: string | null
          owner_id?: string | null
          status?: string
          subject?: string | null
          tenant_id?: string
          unread?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "email_threads_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "email_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "email_threads_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      expense_categories: {
        Row: {
          created_at: string
          icon: string | null
          id: string
          is_active: boolean
          kind: string
          name: string
          tenant_id: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          icon?: string | null
          id?: string
          is_active?: boolean
          kind: string
          name: string
          tenant_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          icon?: string | null
          id?: string
          is_active?: boolean
          kind?: string
          name?: string
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "expense_categories_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      expense_rules: {
        Row: {
          auto_confirm: boolean
          category_id: string | null
          created_at: string
          deal_type_filter: string | null
          id: string
          is_active: boolean
          name: string
          rule_type: string
          tenant_id: string
          updated_at: string
          value: number
        }
        Insert: {
          auto_confirm?: boolean
          category_id?: string | null
          created_at?: string
          deal_type_filter?: string | null
          id?: string
          is_active?: boolean
          name: string
          rule_type: string
          tenant_id: string
          updated_at?: string
          value: number
        }
        Update: {
          auto_confirm?: boolean
          category_id?: string | null
          created_at?: string
          deal_type_filter?: string | null
          id?: string
          is_active?: boolean
          name?: string
          rule_type?: string
          tenant_id?: string
          updated_at?: string
          value?: number
        }
        Relationships: [
          {
            foreignKeyName: "expense_rules_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "expense_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expense_rules_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      expenses: {
        Row: {
          amount: number
          category_id: string | null
          created_at: string
          currency: string
          deal_id: string | null
          description: string | null
          id: string
          incurred_at: string
          kind: string
          owner_id: string | null
          receipt_url: string | null
          recurring_id: string | null
          rule_id: string | null
          source: string
          status: string
          tenant_id: string
          updated_at: string
        }
        Insert: {
          amount: number
          category_id?: string | null
          created_at?: string
          currency?: string
          deal_id?: string | null
          description?: string | null
          id?: string
          incurred_at?: string
          kind: string
          owner_id?: string | null
          receipt_url?: string | null
          recurring_id?: string | null
          rule_id?: string | null
          source?: string
          status?: string
          tenant_id: string
          updated_at?: string
        }
        Update: {
          amount?: number
          category_id?: string | null
          created_at?: string
          currency?: string
          deal_id?: string | null
          description?: string | null
          id?: string
          incurred_at?: string
          kind?: string
          owner_id?: string | null
          receipt_url?: string | null
          recurring_id?: string | null
          rule_id?: string | null
          source?: string
          status?: string
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "expenses_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "expense_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expenses_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "deals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expenses_recurring_id_fkey"
            columns: ["recurring_id"]
            isOneToOne: false
            referencedRelation: "recurring_expenses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expenses_rule_id_fkey"
            columns: ["rule_id"]
            isOneToOne: false
            referencedRelation: "expense_rules"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expenses_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      import_batches: {
        Row: {
          created_at: string
          created_by: string | null
          error_rows: number | null
          file_name: string | null
          file_size: number | null
          id: string
          imported_rows: number | null
          kind: string
          reverted_at: string | null
          reverted_by: string | null
          skipped_rows: number | null
          status: string
          tenant_id: string
          total_rows: number | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          error_rows?: number | null
          file_name?: string | null
          file_size?: number | null
          id?: string
          imported_rows?: number | null
          kind: string
          reverted_at?: string | null
          reverted_by?: string | null
          skipped_rows?: number | null
          status?: string
          tenant_id: string
          total_rows?: number | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          error_rows?: number | null
          file_name?: string | null
          file_size?: number | null
          id?: string
          imported_rows?: number | null
          kind?: string
          reverted_at?: string | null
          reverted_by?: string | null
          skipped_rows?: number | null
          status?: string
          tenant_id?: string
          total_rows?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "import_batches_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      import_rows: {
        Row: {
          batch_id: string
          created_at: string
          error_message: string | null
          id: string
          mapped_data: Json
          raw_data: Json
          row_index: number
          status: string
          target_id: string | null
          target_table: string | null
        }
        Insert: {
          batch_id: string
          created_at?: string
          error_message?: string | null
          id?: string
          mapped_data?: Json
          raw_data?: Json
          row_index: number
          status?: string
          target_id?: string | null
          target_table?: string | null
        }
        Update: {
          batch_id?: string
          created_at?: string
          error_message?: string | null
          id?: string
          mapped_data?: Json
          raw_data?: Json
          row_index?: number
          status?: string
          target_id?: string | null
          target_table?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "import_rows_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "import_batches"
            referencedColumns: ["id"]
          },
        ]
      }
      inbound_call_recipients: {
        Row: {
          call_id: string
          tenant_id: string
          user_id: string
        }
        Insert: {
          call_id: string
          tenant_id: string
          user_id: string
        }
        Update: {
          call_id?: string
          tenant_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "inbound_call_recipients_call_id_fkey"
            columns: ["call_id"]
            isOneToOne: false
            referencedRelation: "calls"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inbound_call_recipients_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      invitations: {
        Row: {
          accepted_at: string | null
          accepted_by: string | null
          created_at: string
          email: string
          expires_at: string
          id: string
          invited_by: string
          role: Database["public"]["Enums"]["app_role"]
          status: string
          tenant_id: string
          token: string
        }
        Insert: {
          accepted_at?: string | null
          accepted_by?: string | null
          created_at?: string
          email: string
          expires_at?: string
          id?: string
          invited_by: string
          role: Database["public"]["Enums"]["app_role"]
          status?: string
          tenant_id: string
          token?: string
        }
        Update: {
          accepted_at?: string | null
          accepted_by?: string | null
          created_at?: string
          email?: string
          expires_at?: string
          id?: string
          invited_by?: string
          role?: Database["public"]["Enums"]["app_role"]
          status?: string
          tenant_id?: string
          token?: string
        }
        Relationships: []
      }
      lead_assistant_briefs: {
        Row: {
          basis_at: string | null
          brief: Json
          contact_id: string
          generated_at: string
          id: string
          model: string | null
          tenant_id: string
        }
        Insert: {
          basis_at?: string | null
          brief?: Json
          contact_id: string
          generated_at?: string
          id?: string
          model?: string | null
          tenant_id: string
        }
        Update: {
          basis_at?: string | null
          brief?: Json
          contact_id?: string
          generated_at?: string
          id?: string
          model?: string | null
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "lead_assistant_briefs_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: true
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_assistant_briefs_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      lead_intake_keys: {
        Row: {
          api_key: string
          created_at: string
          id: string
          is_active: boolean
          label: string
          tenant_id: string
          updated_at: string
        }
        Insert: {
          api_key?: string
          created_at?: string
          id?: string
          is_active?: boolean
          label?: string
          tenant_id: string
          updated_at?: string
        }
        Update: {
          api_key?: string
          created_at?: string
          id?: string
          is_active?: boolean
          label?: string
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "lead_intake_keys_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      lead_source_rules: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          kind: string
          label: string | null
          last_lead_at: string | null
          leads_count: number
          tenant_id: string
          updated_at: string
          value: string
        }
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          kind: string
          label?: string | null
          last_lead_at?: string | null
          leads_count?: number
          tenant_id: string
          updated_at?: string
          value: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          kind?: string
          label?: string | null
          last_lead_at?: string | null
          leads_count?: number
          tenant_id?: string
          updated_at?: string
          value?: string
        }
        Relationships: [
          {
            foreignKeyName: "lead_source_rules_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      message_templates: {
        Row: {
          category: string | null
          content: string
          created_at: string
          created_by: string | null
          id: string
          name: string
          tenant_id: string
          updated_at: string
        }
        Insert: {
          category?: string | null
          content: string
          created_at?: string
          created_by?: string | null
          id?: string
          name: string
          tenant_id: string
          updated_at?: string
        }
        Update: {
          category?: string | null
          content?: string
          created_at?: string
          created_by?: string | null
          id?: string
          name?: string
          tenant_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      messages: {
        Row: {
          body: string
          channel_id: string | null
          conversation_id: string
          created_at: string
          delivered_at: string | null
          direction: Database["public"]["Enums"]["message_direction"]
          id: string
          is_internal_note: boolean
          media_url: string | null
          metadata: Json | null
          read_at: string | null
          sent_at: string
          tenant_id: string
          type: Database["public"]["Enums"]["message_type"]
          wa_status: string | null
        }
        Insert: {
          body: string
          channel_id?: string | null
          conversation_id: string
          created_at?: string
          delivered_at?: string | null
          direction: Database["public"]["Enums"]["message_direction"]
          id?: string
          is_internal_note?: boolean
          media_url?: string | null
          metadata?: Json | null
          read_at?: string | null
          sent_at?: string
          tenant_id: string
          type?: Database["public"]["Enums"]["message_type"]
          wa_status?: string | null
        }
        Update: {
          body?: string
          channel_id?: string | null
          conversation_id?: string
          created_at?: string
          delivered_at?: string | null
          direction?: Database["public"]["Enums"]["message_direction"]
          id?: string
          is_internal_note?: boolean
          media_url?: string | null
          metadata?: Json | null
          read_at?: string | null
          sent_at?: string
          tenant_id?: string
          type?: Database["public"]["Enums"]["message_type"]
          wa_status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "messages_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      meta_form_mappings: {
        Row: {
          created_at: string
          field_map: Json
          form_id: string | null
          form_name: string | null
          id: string
          is_default: boolean
          last_lead_at: string | null
          leads_count: number
          tenant_id: string
          updated_at: string
          utm_map: Json
        }
        Insert: {
          created_at?: string
          field_map?: Json
          form_id?: string | null
          form_name?: string | null
          id?: string
          is_default?: boolean
          last_lead_at?: string | null
          leads_count?: number
          tenant_id: string
          updated_at?: string
          utm_map?: Json
        }
        Update: {
          created_at?: string
          field_map?: Json
          form_id?: string | null
          form_name?: string | null
          id?: string
          is_default?: boolean
          last_lead_at?: string | null
          leads_count?: number
          tenant_id?: string
          updated_at?: string
          utm_map?: Json
        }
        Relationships: [
          {
            foreignKeyName: "meta_form_mappings_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      monthly_goal_assignments: {
        Row: {
          amount: number
          created_at: string
          goal_id: string
          id: string
          share_percent: number
          tenant_id: string
          updated_at: string
          user_id: string
        }
        Insert: {
          amount?: number
          created_at?: string
          goal_id: string
          id?: string
          share_percent?: number
          tenant_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          goal_id?: string
          id?: string
          share_percent?: number
          tenant_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "monthly_goal_assignments_goal_id_fkey"
            columns: ["goal_id"]
            isOneToOne: false
            referencedRelation: "monthly_goals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "monthly_goal_assignments_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      monthly_goal_history: {
        Row: {
          action: string
          after_data: Json | null
          before_data: Json | null
          changed_by: string | null
          created_at: string
          goal_id: string | null
          id: string
          tenant_id: string
        }
        Insert: {
          action: string
          after_data?: Json | null
          before_data?: Json | null
          changed_by?: string | null
          created_at?: string
          goal_id?: string | null
          id?: string
          tenant_id: string
        }
        Update: {
          action?: string
          after_data?: Json | null
          before_data?: Json | null
          changed_by?: string | null
          created_at?: string
          goal_id?: string | null
          id?: string
          tenant_id?: string
        }
        Relationships: []
      }
      monthly_goals: {
        Row: {
          amount: number
          created_at: string
          created_by: string | null
          currency: string
          dimension: string
          dimension_value_text: string | null
          dimension_value_uuid: string | null
          id: string
          is_draft: boolean
          metric: string
          notes: string | null
          period_month: number
          period_year: number
          tenant_id: string
          updated_at: string
        }
        Insert: {
          amount?: number
          created_at?: string
          created_by?: string | null
          currency?: string
          dimension: string
          dimension_value_text?: string | null
          dimension_value_uuid?: string | null
          id?: string
          is_draft?: boolean
          metric?: string
          notes?: string | null
          period_month: number
          period_year: number
          tenant_id: string
          updated_at?: string
        }
        Update: {
          amount?: number
          created_at?: string
          created_by?: string | null
          currency?: string
          dimension?: string
          dimension_value_text?: string | null
          dimension_value_uuid?: string | null
          id?: string
          is_draft?: boolean
          metric?: string
          notes?: string | null
          period_month?: number
          period_year?: number
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "monthly_goals_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          body: string | null
          category: Database["public"]["Enums"]["notification_category"]
          created_at: string
          data: Json
          icon: string | null
          id: string
          link: string | null
          read_at: string | null
          severity: Database["public"]["Enums"]["notification_severity"]
          tenant_id: string
          title: string
          type: string
          user_id: string | null
        }
        Insert: {
          body?: string | null
          category?: Database["public"]["Enums"]["notification_category"]
          created_at?: string
          data?: Json
          icon?: string | null
          id?: string
          link?: string | null
          read_at?: string | null
          severity?: Database["public"]["Enums"]["notification_severity"]
          tenant_id: string
          title: string
          type: string
          user_id?: string | null
        }
        Update: {
          body?: string | null
          category?: Database["public"]["Enums"]["notification_category"]
          created_at?: string
          data?: Json
          icon?: string | null
          id?: string
          link?: string | null
          read_at?: string | null
          severity?: Database["public"]["Enums"]["notification_severity"]
          tenant_id?: string
          title?: string
          type?: string
          user_id?: string | null
        }
        Relationships: []
      }
      notifications_queue: {
        Row: {
          created_at: string
          deliver_after: string
          delivered_at: string | null
          id: string
          payload: Json
          reason: string
          tenant_id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          deliver_after?: string
          delivered_at?: string | null
          id?: string
          payload?: Json
          reason?: string
          tenant_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          deliver_after?: string
          delivered_at?: string | null
          id?: string
          payload?: Json
          reason?: string
          tenant_id?: string
          user_id?: string
        }
        Relationships: []
      }
      org_plan_limits: {
        Row: {
          max_tenants: number
          monthly_price: number
          plan: string
        }
        Insert: {
          max_tenants: number
          monthly_price?: number
          plan: string
        }
        Update: {
          max_tenants?: number
          monthly_price?: number
          plan?: string
        }
        Relationships: []
      }
      organization_members: {
        Row: {
          joined_at: string
          organization_id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          joined_at?: string
          organization_id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          joined_at?: string
          organization_id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "organization_members_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      organizations: {
        Row: {
          created_at: string
          created_by: string
          id: string
          name: string
          plan: string
        }
        Insert: {
          created_at?: string
          created_by: string
          id?: string
          name: string
          plan?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          id?: string
          name?: string
          plan?: string
        }
        Relationships: []
      }
      outcome_typifications: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          label: string
          outcome_id: string | null
          position: number
          sentiment: string
          tenant_id: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          label: string
          outcome_id?: string | null
          position?: number
          sentiment?: string
          tenant_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          label?: string
          outcome_id?: string | null
          position?: number
          sentiment?: string
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "outcome_typifications_outcome_id_fkey"
            columns: ["outcome_id"]
            isOneToOne: false
            referencedRelation: "activity_outcomes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "outcome_typifications_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      pipeline_stage_rules: {
        Row: {
          created_at: string
          from_stage_id: string
          id: string
          is_active: boolean
          pipeline_id: string
          tenant_id: string
          to_stage_id: string
          trigger_event: Database["public"]["Enums"]["pipeline_stage_trigger_event"]
          trigger_filters: Json
          updated_at: string
        }
        Insert: {
          created_at?: string
          from_stage_id: string
          id?: string
          is_active?: boolean
          pipeline_id: string
          tenant_id: string
          to_stage_id: string
          trigger_event: Database["public"]["Enums"]["pipeline_stage_trigger_event"]
          trigger_filters?: Json
          updated_at?: string
        }
        Update: {
          created_at?: string
          from_stage_id?: string
          id?: string
          is_active?: boolean
          pipeline_id?: string
          tenant_id?: string
          to_stage_id?: string
          trigger_event?: Database["public"]["Enums"]["pipeline_stage_trigger_event"]
          trigger_filters?: Json
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "pipeline_stage_rules_from_stage_id_fkey"
            columns: ["from_stage_id"]
            isOneToOne: false
            referencedRelation: "pipeline_stages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pipeline_stage_rules_pipeline_id_fkey"
            columns: ["pipeline_id"]
            isOneToOne: false
            referencedRelation: "pipelines"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pipeline_stage_rules_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pipeline_stage_rules_to_stage_id_fkey"
            columns: ["to_stage_id"]
            isOneToOne: false
            referencedRelation: "pipeline_stages"
            referencedColumns: ["id"]
          },
        ]
      }
      pipeline_stages: {
        Row: {
          color: string
          created_at: string
          id: string
          is_lost: boolean
          is_won: boolean
          name: string
          pipeline_id: string | null
          position: number
          tenant_id: string
        }
        Insert: {
          color?: string
          created_at?: string
          id?: string
          is_lost?: boolean
          is_won?: boolean
          name: string
          pipeline_id?: string | null
          position?: number
          tenant_id: string
        }
        Update: {
          color?: string
          created_at?: string
          id?: string
          is_lost?: boolean
          is_won?: boolean
          name?: string
          pipeline_id?: string | null
          position?: number
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "pipeline_stages_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      pipelines: {
        Row: {
          created_at: string
          id: string
          is_default: boolean
          name: string
          position: number
          tenant_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          is_default?: boolean
          name: string
          position?: number
          tenant_id: string
        }
        Update: {
          created_at?: string
          id?: string
          is_default?: boolean
          name?: string
          position?: number
          tenant_id?: string
        }
        Relationships: []
      }
      plan_limits: {
        Row: {
          ai_credits: number
          allowed_ai_vendors: string[]
          annual_price: number
          max_active_automations: number
          max_pipelines: number
          max_users: number
          monthly_price: number
          plan: string
          whatsapp_credits: number
        }
        Insert: {
          ai_credits?: number
          allowed_ai_vendors?: string[]
          annual_price?: number
          max_active_automations: number
          max_pipelines: number
          max_users: number
          monthly_price?: number
          plan: string
          whatsapp_credits?: number
        }
        Update: {
          ai_credits?: number
          allowed_ai_vendors?: string[]
          annual_price?: number
          max_active_automations?: number
          max_pipelines?: number
          max_users?: number
          monthly_price?: number
          plan?: string
          whatsapp_credits?: number
        }
        Relationships: []
      }
      product_categories: {
        Row: {
          created_at: string
          default_period_months: number | null
          id: string
          is_active: boolean
          is_recurring: boolean
          name: string
          position: number
          tenant_id: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          default_period_months?: number | null
          id?: string
          is_active?: boolean
          is_recurring?: boolean
          name: string
          position?: number
          tenant_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          default_period_months?: number | null
          id?: string
          is_active?: boolean
          is_recurring?: boolean
          name?: string
          position?: number
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_categories_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          category: string | null
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          is_active: boolean
          name: string
          price: number | null
          sku: string | null
          tenant_id: string
          updated_at: string
        }
        Insert: {
          category?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          is_active?: boolean
          name: string
          price?: number | null
          sku?: string | null
          tenant_id: string
          updated_at?: string
        }
        Update: {
          category?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          is_active?: boolean
          name?: string
          price?: number | null
          sku?: string | null
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "products_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          active_tenant_id: string | null
          avatar_url: string | null
          created_at: string
          email: string | null
          full_name: string | null
          id: string
          is_active: boolean
          job_title: string | null
          last_seen_at: string | null
          locale: string
          notification_prefs: Json
          onboarded: boolean
          phone: string | null
          reminder_hour: number
          signature: string | null
          tenant_id: string | null
          timezone: string
          ui_prefs: Json | null
          updated_at: string
          wa_greeting: string | null
        }
        Insert: {
          active_tenant_id?: string | null
          avatar_url?: string | null
          created_at?: string
          email?: string | null
          full_name?: string | null
          id: string
          is_active?: boolean
          job_title?: string | null
          last_seen_at?: string | null
          locale?: string
          notification_prefs?: Json
          onboarded?: boolean
          phone?: string | null
          reminder_hour?: number
          signature?: string | null
          tenant_id?: string | null
          timezone?: string
          ui_prefs?: Json | null
          updated_at?: string
          wa_greeting?: string | null
        }
        Update: {
          active_tenant_id?: string | null
          avatar_url?: string | null
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
          is_active?: boolean
          job_title?: string | null
          last_seen_at?: string | null
          locale?: string
          notification_prefs?: Json
          onboarded?: boolean
          phone?: string | null
          reminder_hour?: number
          signature?: string | null
          tenant_id?: string | null
          timezone?: string
          ui_prefs?: Json | null
          updated_at?: string
          wa_greeting?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "profiles_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      recurrence_definitions: {
        Row: {
          actions: Json
          anticipation_days: number
          created_at: string
          created_by: string | null
          description: string | null
          enabled: boolean
          future_horizon: number
          id: string
          kind: string
          name: string
          period_months: number | null
          product_category_id: string | null
          substitution_rule: Json
          target_pipeline_id: string | null
          target_stage_id: string | null
          tenant_id: string
          updated_at: string
        }
        Insert: {
          actions?: Json
          anticipation_days?: number
          created_at?: string
          created_by?: string | null
          description?: string | null
          enabled?: boolean
          future_horizon?: number
          id?: string
          kind?: string
          name: string
          period_months?: number | null
          product_category_id?: string | null
          substitution_rule?: Json
          target_pipeline_id?: string | null
          target_stage_id?: string | null
          tenant_id: string
          updated_at?: string
        }
        Update: {
          actions?: Json
          anticipation_days?: number
          created_at?: string
          created_by?: string | null
          description?: string | null
          enabled?: boolean
          future_horizon?: number
          id?: string
          kind?: string
          name?: string
          period_months?: number | null
          product_category_id?: string | null
          substitution_rule?: Json
          target_pipeline_id?: string | null
          target_stage_id?: string | null
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "recurrence_definitions_product_category_id_fkey"
            columns: ["product_category_id"]
            isOneToOne: false
            referencedRelation: "product_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recurrence_definitions_target_pipeline_id_fkey"
            columns: ["target_pipeline_id"]
            isOneToOne: false
            referencedRelation: "pipelines"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recurrence_definitions_target_stage_id_fkey"
            columns: ["target_stage_id"]
            isOneToOne: false
            referencedRelation: "pipeline_stages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recurrence_definitions_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      recurrence_occurrences: {
        Row: {
          assigned_to: string | null
          created_at: string
          due_date: string
          executed_at: string | null
          generated_deal_id: string | null
          generated_task_id: string | null
          id: string
          notes: string | null
          price_accepted_at: string | null
          price_quoted: number | null
          recurrence_id: string
          scheduled_at: string | null
          status: string
          subscription_id: string
          tenant_id: string
          updated_at: string
        }
        Insert: {
          assigned_to?: string | null
          created_at?: string
          due_date: string
          executed_at?: string | null
          generated_deal_id?: string | null
          generated_task_id?: string | null
          id?: string
          notes?: string | null
          price_accepted_at?: string | null
          price_quoted?: number | null
          recurrence_id: string
          scheduled_at?: string | null
          status?: string
          subscription_id: string
          tenant_id: string
          updated_at?: string
        }
        Update: {
          assigned_to?: string | null
          created_at?: string
          due_date?: string
          executed_at?: string | null
          generated_deal_id?: string | null
          generated_task_id?: string | null
          id?: string
          notes?: string | null
          price_accepted_at?: string | null
          price_quoted?: number | null
          recurrence_id?: string
          scheduled_at?: string | null
          status?: string
          subscription_id?: string
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "recurrence_occurrences_generated_deal_id_fkey"
            columns: ["generated_deal_id"]
            isOneToOne: false
            referencedRelation: "deals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recurrence_occurrences_generated_task_id_fkey"
            columns: ["generated_task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recurrence_occurrences_recurrence_id_fkey"
            columns: ["recurrence_id"]
            isOneToOne: false
            referencedRelation: "recurrence_definitions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recurrence_occurrences_subscription_id_fkey"
            columns: ["subscription_id"]
            isOneToOne: false
            referencedRelation: "recurrence_subscriptions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recurrence_occurrences_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      recurrence_subscriptions: {
        Row: {
          cancel_reason: string | null
          cancelled_at: string | null
          contact_id: string | null
          created_at: string
          entity_id: string
          entity_type: string
          id: string
          last_executed_date: string | null
          metadata: Json
          next_due_date: string | null
          recurrence_id: string
          status: string
          tenant_id: string
          updated_at: string
        }
        Insert: {
          cancel_reason?: string | null
          cancelled_at?: string | null
          contact_id?: string | null
          created_at?: string
          entity_id: string
          entity_type?: string
          id?: string
          last_executed_date?: string | null
          metadata?: Json
          next_due_date?: string | null
          recurrence_id: string
          status?: string
          tenant_id: string
          updated_at?: string
        }
        Update: {
          cancel_reason?: string | null
          cancelled_at?: string | null
          contact_id?: string | null
          created_at?: string
          entity_id?: string
          entity_type?: string
          id?: string
          last_executed_date?: string | null
          metadata?: Json
          next_due_date?: string | null
          recurrence_id?: string
          status?: string
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "recurrence_subscriptions_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recurrence_subscriptions_recurrence_id_fkey"
            columns: ["recurrence_id"]
            isOneToOne: false
            referencedRelation: "recurrence_definitions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recurrence_subscriptions_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      recurring_expenses: {
        Row: {
          amount: number
          category_id: string | null
          created_at: string
          day_of_month: number
          description: string | null
          id: string
          is_active: boolean
          tenant_id: string
          updated_at: string
        }
        Insert: {
          amount: number
          category_id?: string | null
          created_at?: string
          day_of_month?: number
          description?: string | null
          id?: string
          is_active?: boolean
          tenant_id: string
          updated_at?: string
        }
        Update: {
          amount?: number
          category_id?: string | null
          created_at?: string
          day_of_month?: number
          description?: string | null
          id?: string
          is_active?: boolean
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "recurring_expenses_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "expense_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recurring_expenses_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      rejected_leads: {
        Row: {
          contact_id: string | null
          created_at: string
          email: string | null
          id: string
          name: string | null
          payload: Json
          phone: string | null
          reason: string
          resolved_at: string | null
          resolved_by: string | null
          rule_kind: string | null
          rule_value: string | null
          status: string
          tenant_id: string
        }
        Insert: {
          contact_id?: string | null
          created_at?: string
          email?: string | null
          id?: string
          name?: string | null
          payload?: Json
          phone?: string | null
          reason: string
          resolved_at?: string | null
          resolved_by?: string | null
          rule_kind?: string | null
          rule_value?: string | null
          status?: string
          tenant_id: string
        }
        Update: {
          contact_id?: string | null
          created_at?: string
          email?: string | null
          id?: string
          name?: string | null
          payload?: Json
          phone?: string | null
          reason?: string
          resolved_at?: string | null
          resolved_by?: string | null
          rule_kind?: string | null
          rule_value?: string | null
          status?: string
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "rejected_leads_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      sales_agent_goal_rules: {
        Row: {
          active: boolean
          agent_id: string
          allow_close: boolean
          autonomy: string
          conditions: Json
          created_at: string
          goal: string
          handoff_rules: Json
          id: string
          key_message: string
          name: string
          priority: number
          tenant_id: string
          updated_at: string
        }
        Insert: {
          active?: boolean
          agent_id: string
          allow_close?: boolean
          autonomy?: string
          conditions?: Json
          created_at?: string
          goal?: string
          handoff_rules?: Json
          id?: string
          key_message?: string
          name?: string
          priority?: number
          tenant_id: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          agent_id?: string
          allow_close?: boolean
          autonomy?: string
          conditions?: Json
          created_at?: string
          goal?: string
          handoff_rules?: Json
          id?: string
          key_message?: string
          name?: string
          priority?: number
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "sales_agent_goal_rules_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "sales_agents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sales_agent_goal_rules_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      sales_agent_knowledge: {
        Row: {
          agent_id: string | null
          content: string
          created_at: string
          id: string
          kind: string
          product_id: string | null
          tenant_id: string
          title: string
          updated_at: string
          url: string | null
        }
        Insert: {
          agent_id?: string | null
          content?: string
          created_at?: string
          id?: string
          kind?: string
          product_id?: string | null
          tenant_id: string
          title?: string
          updated_at?: string
          url?: string | null
        }
        Update: {
          agent_id?: string | null
          content?: string
          created_at?: string
          id?: string
          kind?: string
          product_id?: string | null
          tenant_id?: string
          title?: string
          updated_at?: string
          url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sales_agent_knowledge_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "sales_agents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sales_agent_knowledge_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sales_agent_knowledge_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      sales_agent_sessions: {
        Row: {
          agent_id: string
          applied_goal: string
          applied_rule_id: string | null
          contact_id: string
          created_at: string
          first_reply_at: string | null
          handoff_at: string | null
          handoff_reason: string | null
          id: string
          last_agent_message_at: string | null
          last_channel: string
          lead_replied: boolean
          missing_fields: Json
          paused_until: string | null
          pipeline_id: string
          plan: Json
          profile_complete: boolean
          profile_data: Json
          replies_date: string | null
          replies_today: number
          score: number
          state: string
          tenant_id: string
          updated_at: string
        }
        Insert: {
          agent_id: string
          applied_goal?: string
          applied_rule_id?: string | null
          contact_id: string
          created_at?: string
          first_reply_at?: string | null
          handoff_at?: string | null
          handoff_reason?: string | null
          id?: string
          last_agent_message_at?: string | null
          last_channel?: string
          lead_replied?: boolean
          missing_fields?: Json
          paused_until?: string | null
          pipeline_id: string
          plan?: Json
          profile_complete?: boolean
          profile_data?: Json
          replies_date?: string | null
          replies_today?: number
          score?: number
          state?: string
          tenant_id: string
          updated_at?: string
        }
        Update: {
          agent_id?: string
          applied_goal?: string
          applied_rule_id?: string | null
          contact_id?: string
          created_at?: string
          first_reply_at?: string | null
          handoff_at?: string | null
          handoff_reason?: string | null
          id?: string
          last_agent_message_at?: string | null
          last_channel?: string
          lead_replied?: boolean
          missing_fields?: Json
          paused_until?: string | null
          pipeline_id?: string
          plan?: Json
          profile_complete?: boolean
          profile_data?: Json
          replies_date?: string | null
          replies_today?: number
          score?: number
          state?: string
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "sales_agent_sessions_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "sales_agents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sales_agent_sessions_applied_rule_id_fkey"
            columns: ["applied_rule_id"]
            isOneToOne: false
            referencedRelation: "sales_agent_goal_rules"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sales_agent_sessions_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sales_agent_sessions_pipeline_id_fkey"
            columns: ["pipeline_id"]
            isOneToOne: false
            referencedRelation: "pipelines"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sales_agent_sessions_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      sales_agents: {
        Row: {
          assignment_conditions: Json
          assignment_rule: string
          autonomy: string
          autonomy_config: Json
          caps: Json
          channels: Json
          created_at: string
          default_allow_close: boolean
          default_goal: string
          default_handoff: Json
          default_key_message: string
          enabled: boolean
          examples: string
          format_rules: Json
          handoff_message: string
          handoff_stage_id: string | null
          handoff_triggers: Json
          id: string
          identity: string
          is_default: boolean
          language: string
          name: string
          never_do: string
          objections: string
          out_of_scope: string
          pipeline_id: string
          priority: number
          privacy_url: string
          profiled_stage_id: string | null
          profiling_fields: Json
          profiling_notes: string
          public_key: string
          sla_minutes: number
          tenant_id: string
          tone: string
          updated_at: string
        }
        Insert: {
          assignment_conditions?: Json
          assignment_rule?: string
          autonomy?: string
          autonomy_config?: Json
          caps?: Json
          channels?: Json
          created_at?: string
          default_allow_close?: boolean
          default_goal?: string
          default_handoff?: Json
          default_key_message?: string
          enabled?: boolean
          examples?: string
          format_rules?: Json
          handoff_message?: string
          handoff_stage_id?: string | null
          handoff_triggers?: Json
          id?: string
          identity?: string
          is_default?: boolean
          language?: string
          name?: string
          never_do?: string
          objections?: string
          out_of_scope?: string
          pipeline_id: string
          priority?: number
          privacy_url?: string
          profiled_stage_id?: string | null
          profiling_fields?: Json
          profiling_notes?: string
          public_key?: string
          sla_minutes?: number
          tenant_id: string
          tone?: string
          updated_at?: string
        }
        Update: {
          assignment_conditions?: Json
          assignment_rule?: string
          autonomy?: string
          autonomy_config?: Json
          caps?: Json
          channels?: Json
          created_at?: string
          default_allow_close?: boolean
          default_goal?: string
          default_handoff?: Json
          default_key_message?: string
          enabled?: boolean
          examples?: string
          format_rules?: Json
          handoff_message?: string
          handoff_stage_id?: string | null
          handoff_triggers?: Json
          id?: string
          identity?: string
          is_default?: boolean
          language?: string
          name?: string
          never_do?: string
          objections?: string
          out_of_scope?: string
          pipeline_id?: string
          priority?: number
          privacy_url?: string
          profiled_stage_id?: string | null
          profiling_fields?: Json
          profiling_notes?: string
          public_key?: string
          sla_minutes?: number
          tenant_id?: string
          tone?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "sales_agents_handoff_stage_id_fkey"
            columns: ["handoff_stage_id"]
            isOneToOne: false
            referencedRelation: "pipeline_stages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sales_agents_pipeline_id_fkey"
            columns: ["pipeline_id"]
            isOneToOne: false
            referencedRelation: "pipelines"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sales_agents_profiled_stage_id_fkey"
            columns: ["profiled_stage_id"]
            isOneToOne: false
            referencedRelation: "pipeline_stages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sales_agents_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
      }
      tasks: {
        Row: {
          assignee_id: string | null
          closed_at: string | null
          closed_note: string | null
          closed_via: string | null
          completed: boolean
          contact_id: string | null
          created_at: string
          deal_id: string | null
          due_at: string | null
          id: string
          task_kind: string | null
          tenant_id: string
          title: string
          updated_at: string
        }
        Insert: {
          assignee_id?: string | null
          closed_at?: string | null
          closed_note?: string | null
          closed_via?: string | null
          completed?: boolean
          contact_id?: string | null
          created_at?: string
          deal_id?: string | null
          due_at?: string | null
          id?: string
          task_kind?: string | null
          tenant_id: string
          title: string
          updated_at?: string
        }
        Update: {
          assignee_id?: string | null
          closed_at?: string | null
          closed_note?: string | null
          closed_via?: string | null
          completed?: boolean
          contact_id?: string | null
          created_at?: string
          deal_id?: string | null
          due_at?: string | null
          id?: string
          task_kind?: string | null
          tenant_id?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tasks_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "deals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      tenant_call_receiving_preferences: {
        Row: {
          phone_enabled: boolean
          phone_number: string | null
          tenant_id: string
          updated_at: string
          user_id: string
        }
        Insert: {
          phone_enabled?: boolean
          phone_number?: string | null
          tenant_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          phone_enabled?: boolean
          phone_number?: string | null
          tenant_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tenant_call_receiving_preferences_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tenant_call_receiving_preferences_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      tenant_credit_balances: {
        Row: {
          ai_included: number
          ai_purchased: number
          ai_used: number
          created_at: string
          id: string
          period_start: string
          tenant_id: string
          updated_at: string
          whatsapp_included: number
          whatsapp_purchased: number
          whatsapp_used: number
        }
        Insert: {
          ai_included?: number
          ai_purchased?: number
          ai_used?: number
          created_at?: string
          id?: string
          period_start: string
          tenant_id: string
          updated_at?: string
          whatsapp_included?: number
          whatsapp_purchased?: number
          whatsapp_used?: number
        }
        Update: {
          ai_included?: number
          ai_purchased?: number
          ai_used?: number
          created_at?: string
          id?: string
          period_start?: string
          tenant_id?: string
          updated_at?: string
          whatsapp_included?: number
          whatsapp_purchased?: number
          whatsapp_used?: number
        }
        Relationships: [
          {
            foreignKeyName: "tenant_credit_balances_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      tenant_inbound_call_settings: {
        Row: {
          allowed_user_ids: string[]
          phone_mode: string
          tenant_id: string
          unassigned_mode: string
          unassigned_user_id: string | null
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          allowed_user_ids?: string[]
          phone_mode?: string
          tenant_id: string
          unassigned_mode?: string
          unassigned_user_id?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          allowed_user_ids?: string[]
          phone_mode?: string
          tenant_id?: string
          unassigned_mode?: string
          unassigned_user_id?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tenant_inbound_call_settings_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: true
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      tenant_invoices: {
        Row: {
          concept: string | null
          created_at: string
          currency: string
          folio: string | null
          id: string
          issuer_name: string | null
          issuer_rfc: string | null
          pdf_path: string | null
          period: string
          receiver_name: string | null
          receiver_rfc: string | null
          status: string
          subtotal: number | null
          tax: number | null
          tenant_id: string
          total: number
          uuid_fiscal: string | null
          xml_path: string | null
        }
        Insert: {
          concept?: string | null
          created_at?: string
          currency?: string
          folio?: string | null
          id?: string
          issuer_name?: string | null
          issuer_rfc?: string | null
          pdf_path?: string | null
          period: string
          receiver_name?: string | null
          receiver_rfc?: string | null
          status?: string
          subtotal?: number | null
          tax?: number | null
          tenant_id: string
          total?: number
          uuid_fiscal?: string | null
          xml_path?: string | null
        }
        Update: {
          concept?: string | null
          created_at?: string
          currency?: string
          folio?: string | null
          id?: string
          issuer_name?: string | null
          issuer_rfc?: string | null
          pdf_path?: string | null
          period?: string
          receiver_name?: string | null
          receiver_rfc?: string | null
          status?: string
          subtotal?: number | null
          tax?: number | null
          tenant_id?: string
          total?: number
          uuid_fiscal?: string | null
          xml_path?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tenant_invoices_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      tenant_modules: {
        Row: {
          activated_at: string
          activated_by: string | null
          created_at: string
          id: string
          module_id: string
          monthly_price_mxn: number
          pricing_model: string
          status: string
          tenant_id: string
          updated_at: string
        }
        Insert: {
          activated_at?: string
          activated_by?: string | null
          created_at?: string
          id?: string
          module_id: string
          monthly_price_mxn?: number
          pricing_model: string
          status?: string
          tenant_id: string
          updated_at?: string
        }
        Update: {
          activated_at?: string
          activated_by?: string | null
          created_at?: string
          id?: string
          module_id?: string
          monthly_price_mxn?: number
          pricing_model?: string
          status?: string
          tenant_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      tenant_monthly_goals: {
        Row: {
          count_business_days: boolean
          created_at: string
          created_by: string | null
          id: string
          monthly_goal_by_type: Json
          monthly_goal_total: number
          note: string | null
          period_month: number
          period_year: number
          tenant_id: string
        }
        Insert: {
          count_business_days?: boolean
          created_at?: string
          created_by?: string | null
          id?: string
          monthly_goal_by_type?: Json
          monthly_goal_total?: number
          note?: string | null
          period_month: number
          period_year: number
          tenant_id: string
        }
        Update: {
          count_business_days?: boolean
          created_at?: string
          created_by?: string | null
          id?: string
          monthly_goal_by_type?: Json
          monthly_goal_total?: number
          note?: string | null
          period_month?: number
          period_year?: number
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tenant_monthly_goals_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      tenant_phone_call_settings: {
        Row: {
          allow_all: boolean
          allowed_user_ids: string[]
          tenant_id: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          allow_all?: boolean
          allowed_user_ids?: string[]
          tenant_id: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          allow_all?: boolean
          allowed_user_ids?: string[]
          tenant_id?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tenant_phone_call_settings_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: true
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tenant_phone_call_settings_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      tenants: {
        Row: {
          ai_model: string
          ai_vendor: string
          billing_start_date: string
          brand_name: string | null
          brand_primary: string | null
          bulk_edit_allow_admins: boolean
          bulk_edit_delete_enabled: boolean
          bulk_edit_enabled: boolean
          bulk_edit_entities: string[]
          contact_inactivity_days: number | null
          count_business_days: boolean
          created_at: string
          currency: string
          customer_inactivity_months: number | null
          deal_name_template: string | null
          feature_advanced_tracking: boolean
          feature_deal_types: boolean
          feature_expenses: boolean
          feature_recurrences: boolean
          feature_wa_campaigns: boolean
          id: string
          industry: string | null
          lifecycle_grace_days: number
          locale: string
          logo_url: string | null
          monthly_goal_by_type: Json
          monthly_goal_total: number
          mrr: number
          name: string
          no_response_days: number
          nps: number | null
          organization_id: string
          plan: string
          profit_thresholds: Json
          sales_channel: string | null
          status: string
          team_size: string | null
          timezone: string
          track_ip: boolean
          trial_ends_at: string | null
          wa_spend_policy: Json
          wa_team_dedicated: boolean
          whatsapp_phone: string | null
        }
        Insert: {
          ai_model?: string
          ai_vendor?: string
          billing_start_date?: string
          brand_name?: string | null
          brand_primary?: string | null
          bulk_edit_allow_admins?: boolean
          bulk_edit_delete_enabled?: boolean
          bulk_edit_enabled?: boolean
          bulk_edit_entities?: string[]
          contact_inactivity_days?: number | null
          count_business_days?: boolean
          created_at?: string
          currency?: string
          customer_inactivity_months?: number | null
          deal_name_template?: string | null
          feature_advanced_tracking?: boolean
          feature_deal_types?: boolean
          feature_expenses?: boolean
          feature_recurrences?: boolean
          feature_wa_campaigns?: boolean
          id?: string
          industry?: string | null
          lifecycle_grace_days?: number
          locale?: string
          logo_url?: string | null
          monthly_goal_by_type?: Json
          monthly_goal_total?: number
          mrr?: number
          name: string
          no_response_days?: number
          nps?: number | null
          organization_id: string
          plan?: string
          profit_thresholds?: Json
          sales_channel?: string | null
          status?: string
          team_size?: string | null
          timezone?: string
          track_ip?: boolean
          trial_ends_at?: string | null
          wa_spend_policy?: Json
          wa_team_dedicated?: boolean
          whatsapp_phone?: string | null
        }
        Update: {
          ai_model?: string
          ai_vendor?: string
          billing_start_date?: string
          brand_name?: string | null
          brand_primary?: string | null
          bulk_edit_allow_admins?: boolean
          bulk_edit_delete_enabled?: boolean
          bulk_edit_enabled?: boolean
          bulk_edit_entities?: string[]
          contact_inactivity_days?: number | null
          count_business_days?: boolean
          created_at?: string
          currency?: string
          customer_inactivity_months?: number | null
          deal_name_template?: string | null
          feature_advanced_tracking?: boolean
          feature_deal_types?: boolean
          feature_expenses?: boolean
          feature_recurrences?: boolean
          feature_wa_campaigns?: boolean
          id?: string
          industry?: string | null
          lifecycle_grace_days?: number
          locale?: string
          logo_url?: string | null
          monthly_goal_by_type?: Json
          monthly_goal_total?: number
          mrr?: number
          name?: string
          no_response_days?: number
          nps?: number | null
          organization_id?: string
          plan?: string
          profit_thresholds?: Json
          sales_channel?: string | null
          status?: string
          team_size?: string | null
          timezone?: string
          track_ip?: boolean
          trial_ends_at?: string | null
          wa_spend_policy?: Json
          wa_team_dedicated?: boolean
          whatsapp_phone?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tenants_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          tenant_id: string | null
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          tenant_id?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          tenant_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_roles_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      wa_campaign_steps: {
        Row: {
          body_text: string | null
          campaign_id: string
          created_at: string
          id: string
          kind: string
          step_order: number
          template_id: string | null
          template_variables: Json
          tenant_id: string
          updated_at: string
          wait_hours: number
        }
        Insert: {
          body_text?: string | null
          campaign_id: string
          created_at?: string
          id?: string
          kind?: string
          step_order?: number
          template_id?: string | null
          template_variables?: Json
          tenant_id: string
          updated_at?: string
          wait_hours?: number
        }
        Update: {
          body_text?: string | null
          campaign_id?: string
          created_at?: string
          id?: string
          kind?: string
          step_order?: number
          template_id?: string | null
          template_variables?: Json
          tenant_id?: string
          updated_at?: string
          wait_hours?: number
        }
        Relationships: [
          {
            foreignKeyName: "wa_campaign_steps_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "wa_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wa_campaign_steps_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "wa_templates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wa_campaign_steps_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      wa_campaigns: {
        Row: {
          conditions: Json
          created_at: string
          created_by: string | null
          id: string
          is_active: boolean
          name: string
          objective: string
          priority: number
          rule_mode: string
          rule_prompt: string | null
          rule_unresolved: Json
          schedule: Json
          stop_on_closed: boolean
          stop_on_reply: boolean
          stop_on_stage_change: boolean
          tenant_id: string
          updated_at: string
        }
        Insert: {
          conditions?: Json
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          name: string
          objective?: string
          priority?: number
          rule_mode?: string
          rule_prompt?: string | null
          rule_unresolved?: Json
          schedule?: Json
          stop_on_closed?: boolean
          stop_on_reply?: boolean
          stop_on_stage_change?: boolean
          tenant_id: string
          updated_at?: string
        }
        Update: {
          conditions?: Json
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          name?: string
          objective?: string
          priority?: number
          rule_mode?: string
          rule_prompt?: string | null
          rule_unresolved?: Json
          schedule?: Json
          stop_on_closed?: boolean
          stop_on_reply?: boolean
          stop_on_stage_change?: boolean
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "wa_campaigns_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      wa_enrollments: {
        Row: {
          campaign_id: string
          contact_id: string
          created_at: string
          current_step: number
          deal_id: string | null
          enrolled_stage_id: string | null
          exit_reason: string | null
          id: string
          next_send_at: string | null
          status: string
          tenant_id: string
          updated_at: string
        }
        Insert: {
          campaign_id: string
          contact_id: string
          created_at?: string
          current_step?: number
          deal_id?: string | null
          enrolled_stage_id?: string | null
          exit_reason?: string | null
          id?: string
          next_send_at?: string | null
          status?: string
          tenant_id: string
          updated_at?: string
        }
        Update: {
          campaign_id?: string
          contact_id?: string
          created_at?: string
          current_step?: number
          deal_id?: string | null
          enrolled_stage_id?: string | null
          exit_reason?: string | null
          id?: string
          next_send_at?: string | null
          status?: string
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "wa_enrollments_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "wa_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wa_enrollments_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wa_enrollments_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "deals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wa_enrollments_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      wa_step_sends: {
        Row: {
          blast_id: string | null
          campaign_id: string | null
          comment: string | null
          contact_id: string | null
          conversation_id: string | null
          created_at: string
          enrollment_id: string | null
          error_message: string | null
          id: string
          result: string | null
          result_typification: string | null
          sent_at: string | null
          stage_id: string | null
          stage_name: string | null
          status: string
          step_id: string | null
          step_order: number | null
          tenant_id: string
          updated_at: string
          wamid: string | null
        }
        Insert: {
          blast_id?: string | null
          campaign_id?: string | null
          comment?: string | null
          contact_id?: string | null
          conversation_id?: string | null
          created_at?: string
          enrollment_id?: string | null
          error_message?: string | null
          id?: string
          result?: string | null
          result_typification?: string | null
          sent_at?: string | null
          stage_id?: string | null
          stage_name?: string | null
          status?: string
          step_id?: string | null
          step_order?: number | null
          tenant_id: string
          updated_at?: string
          wamid?: string | null
        }
        Update: {
          blast_id?: string | null
          campaign_id?: string | null
          comment?: string | null
          contact_id?: string | null
          conversation_id?: string | null
          created_at?: string
          enrollment_id?: string | null
          error_message?: string | null
          id?: string
          result?: string | null
          result_typification?: string | null
          sent_at?: string | null
          stage_id?: string | null
          stage_name?: string | null
          status?: string
          step_id?: string | null
          step_order?: number | null
          tenant_id?: string
          updated_at?: string
          wamid?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "wa_step_sends_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "wa_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wa_step_sends_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wa_step_sends_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wa_step_sends_enrollment_id_fkey"
            columns: ["enrollment_id"]
            isOneToOne: false
            referencedRelation: "wa_enrollments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wa_step_sends_step_id_fkey"
            columns: ["step_id"]
            isOneToOne: false
            referencedRelation: "wa_campaign_steps"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wa_step_sends_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      wa_templates: {
        Row: {
          body_text: string | null
          category: string | null
          channel_id: string | null
          components: Json | null
          created_at: string
          id: string
          language: string
          name: string
          status: string
          synced_at: string | null
          tenant_id: string
          updated_at: string
          variables: Json
        }
        Insert: {
          body_text?: string | null
          category?: string | null
          channel_id?: string | null
          components?: Json | null
          created_at?: string
          id?: string
          language?: string
          name: string
          status?: string
          synced_at?: string | null
          tenant_id: string
          updated_at?: string
          variables?: Json
        }
        Update: {
          body_text?: string | null
          category?: string | null
          channel_id?: string | null
          components?: Json | null
          created_at?: string
          id?: string
          language?: string
          name?: string
          status?: string
          synced_at?: string | null
          tenant_id?: string
          updated_at?: string
          variables?: Json
        }
        Relationships: [
          {
            foreignKeyName: "wa_templates_channel_id_fkey"
            columns: ["channel_id"]
            isOneToOne: false
            referencedRelation: "platform_whatsapp_bot"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wa_templates_channel_id_fkey"
            columns: ["channel_id"]
            isOneToOne: false
            referencedRelation: "whatsapp_channels"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wa_templates_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      web_chat_messages: {
        Row: {
          body: string
          created_at: string
          id: string
          role: string
          session_id: string
          tenant_id: string
        }
        Insert: {
          body: string
          created_at?: string
          id?: string
          role: string
          session_id: string
          tenant_id: string
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          role?: string
          session_id?: string
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "web_chat_messages_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "web_chat_sessions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "web_chat_messages_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      web_chat_sessions: {
        Row: {
          agent_id: string
          contact_id: string | null
          contact_isolated: boolean
          created_at: string
          deal_id: string | null
          id: string
          last_message_at: string
          pipeline_id: string | null
          tenant_id: string
          visitor_email: string
          visitor_name: string
          visitor_phone: string
        }
        Insert: {
          agent_id: string
          contact_id?: string | null
          contact_isolated?: boolean
          created_at?: string
          deal_id?: string | null
          id?: string
          last_message_at?: string
          pipeline_id?: string | null
          tenant_id: string
          visitor_email?: string
          visitor_name?: string
          visitor_phone?: string
        }
        Update: {
          agent_id?: string
          contact_id?: string | null
          contact_isolated?: boolean
          created_at?: string
          deal_id?: string | null
          id?: string
          last_message_at?: string
          pipeline_id?: string | null
          tenant_id?: string
          visitor_email?: string
          visitor_name?: string
          visitor_phone?: string
        }
        Relationships: [
          {
            foreignKeyName: "web_chat_sessions_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "sales_agents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "web_chat_sessions_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "web_chat_sessions_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "deals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "web_chat_sessions_pipeline_id_fkey"
            columns: ["pipeline_id"]
            isOneToOne: false
            referencedRelation: "pipelines"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "web_chat_sessions_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      whatsapp_channels: {
        Row: {
          access_token: string | null
          access_token_secret_name: string | null
          business_account_id: string | null
          connected_at: string | null
          created_at: string
          display_name: string | null
          id: string
          is_default: boolean
          is_platform: boolean
          kind: Database["public"]["Enums"]["whatsapp_channel_kind"]
          label: string | null
          last_error: string | null
          last_inbound_at: string | null
          last_inbound_from: string | null
          last_webhook_at: string | null
          last_webhook_payload: Json | null
          messaging_limit: string | null
          pause_reason: string | null
          paused_at: string | null
          phone_number: string | null
          phone_number_id: string | null
          position: number
          provider: string
          quality_rating: string | null
          status: Database["public"]["Enums"]["whatsapp_channel_status"]
          tenant_id: string | null
          updated_at: string
          verify_token: string
        }
        Insert: {
          access_token?: string | null
          access_token_secret_name?: string | null
          business_account_id?: string | null
          connected_at?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          is_default?: boolean
          is_platform?: boolean
          kind: Database["public"]["Enums"]["whatsapp_channel_kind"]
          label?: string | null
          last_error?: string | null
          last_inbound_at?: string | null
          last_inbound_from?: string | null
          last_webhook_at?: string | null
          last_webhook_payload?: Json | null
          messaging_limit?: string | null
          pause_reason?: string | null
          paused_at?: string | null
          phone_number?: string | null
          phone_number_id?: string | null
          position?: number
          provider?: string
          quality_rating?: string | null
          status?: Database["public"]["Enums"]["whatsapp_channel_status"]
          tenant_id?: string | null
          updated_at?: string
          verify_token: string
        }
        Update: {
          access_token?: string | null
          access_token_secret_name?: string | null
          business_account_id?: string | null
          connected_at?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          is_default?: boolean
          is_platform?: boolean
          kind?: Database["public"]["Enums"]["whatsapp_channel_kind"]
          label?: string | null
          last_error?: string | null
          last_inbound_at?: string | null
          last_inbound_from?: string | null
          last_webhook_at?: string | null
          last_webhook_payload?: Json | null
          messaging_limit?: string | null
          pause_reason?: string | null
          paused_at?: string | null
          phone_number?: string | null
          phone_number_id?: string | null
          position?: number
          provider?: string
          quality_rating?: string | null
          status?: Database["public"]["Enums"]["whatsapp_channel_status"]
          tenant_id?: string | null
          updated_at?: string
          verify_token?: string
        }
        Relationships: []
      }
      whatsapp_command_log: {
        Row: {
          action_payload: Json | null
          channel_id: string | null
          confirmation_token: string | null
          created_at: string
          error_message: string | null
          executed_at: string | null
          from_phone: string
          id: string
          intent: string | null
          pending_context: Json | null
          prompt: string
          reply: string | null
          result_entity_id: string | null
          result_entity_type: string | null
          status: Database["public"]["Enums"]["whatsapp_command_status"]
          tenant_id: string
          undone_at: string | null
          user_id: string | null
        }
        Insert: {
          action_payload?: Json | null
          channel_id?: string | null
          confirmation_token?: string | null
          created_at?: string
          error_message?: string | null
          executed_at?: string | null
          from_phone: string
          id?: string
          intent?: string | null
          pending_context?: Json | null
          prompt: string
          reply?: string | null
          result_entity_id?: string | null
          result_entity_type?: string | null
          status?: Database["public"]["Enums"]["whatsapp_command_status"]
          tenant_id: string
          undone_at?: string | null
          user_id?: string | null
        }
        Update: {
          action_payload?: Json | null
          channel_id?: string | null
          confirmation_token?: string | null
          created_at?: string
          error_message?: string | null
          executed_at?: string | null
          from_phone?: string
          id?: string
          intent?: string | null
          pending_context?: Json | null
          prompt?: string
          reply?: string | null
          result_entity_id?: string | null
          result_entity_type?: string | null
          status?: Database["public"]["Enums"]["whatsapp_command_status"]
          tenant_id?: string
          undone_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      whatsapp_conversation_billing: {
        Row: {
          category: string
          channel_id: string | null
          contact_id: string | null
          conversation_id: string | null
          created_at: string
          credits_charged: number
          direction: string
          id: string
          provider_cost_mxn: number
          tenant_id: string
          updated_at: string
          window_expires_at: string
          window_start: string
        }
        Insert: {
          category?: string
          channel_id?: string | null
          contact_id?: string | null
          conversation_id?: string | null
          created_at?: string
          credits_charged?: number
          direction?: string
          id?: string
          provider_cost_mxn?: number
          tenant_id: string
          updated_at?: string
          window_expires_at?: string
          window_start?: string
        }
        Update: {
          category?: string
          channel_id?: string | null
          contact_id?: string | null
          conversation_id?: string | null
          created_at?: string
          credits_charged?: number
          direction?: string
          id?: string
          provider_cost_mxn?: number
          tenant_id?: string
          updated_at?: string
          window_expires_at?: string
          window_start?: string
        }
        Relationships: [
          {
            foreignKeyName: "whatsapp_conversation_billing_channel_id_fkey"
            columns: ["channel_id"]
            isOneToOne: false
            referencedRelation: "platform_whatsapp_bot"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "whatsapp_conversation_billing_channel_id_fkey"
            columns: ["channel_id"]
            isOneToOne: false
            referencedRelation: "whatsapp_channels"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "whatsapp_conversation_billing_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "whatsapp_conversation_billing_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      whatsapp_rate_card: {
        Row: {
          category: string
          country_code: string
          created_at: string
          credit_factor: number
          id: string
          provider_cost_mxn: number
          updated_at: string
        }
        Insert: {
          category: string
          country_code?: string
          created_at?: string
          credit_factor?: number
          id?: string
          provider_cost_mxn?: number
          updated_at?: string
        }
        Update: {
          category?: string
          country_code?: string
          created_at?: string
          credit_factor?: number
          id?: string
          provider_cost_mxn?: number
          updated_at?: string
        }
        Relationships: []
      }
      whatsapp_user_access: {
        Row: {
          created_at: string
          display_name: string | null
          enabled: boolean
          id: string
          permission_level: Database["public"]["Enums"]["whatsapp_permission_level"]
          phone_e164: string
          tenant_id: string
          updated_at: string
          user_id: string | null
          web_enabled: boolean
        }
        Insert: {
          created_at?: string
          display_name?: string | null
          enabled?: boolean
          id?: string
          permission_level?: Database["public"]["Enums"]["whatsapp_permission_level"]
          phone_e164: string
          tenant_id: string
          updated_at?: string
          user_id?: string | null
          web_enabled?: boolean
        }
        Update: {
          created_at?: string
          display_name?: string | null
          enabled?: boolean
          id?: string
          permission_level?: Database["public"]["Enums"]["whatsapp_permission_level"]
          phone_e164?: string
          tenant_id?: string
          updated_at?: string
          user_id?: string | null
          web_enabled?: boolean
        }
        Relationships: []
      }
      whatsapp_webhook_log: {
        Row: {
          id: string
          kind: string
          matched_channel_id: string | null
          note: string | null
          payload: Json | null
          phone_number_id: string | null
          received_at: string
          tenant_id: string | null
        }
        Insert: {
          id?: string
          kind: string
          matched_channel_id?: string | null
          note?: string | null
          payload?: Json | null
          phone_number_id?: string | null
          received_at?: string
          tenant_id?: string | null
        }
        Update: {
          id?: string
          kind?: string
          matched_channel_id?: string | null
          note?: string | null
          payload?: Json | null
          phone_number_id?: string | null
          received_at?: string
          tenant_id?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      platform_whatsapp_bot: {
        Row: {
          display_name: string | null
          id: string | null
          label: string | null
          phone_number: string | null
          status: Database["public"]["Enums"]["whatsapp_channel_status"] | null
        }
        Insert: {
          display_name?: string | null
          id?: string | null
          label?: string | null
          phone_number?: string | null
          status?: Database["public"]["Enums"]["whatsapp_channel_status"] | null
        }
        Update: {
          display_name?: string | null
          id?: string | null
          label?: string | null
          phone_number?: string | null
          status?: Database["public"]["Enums"]["whatsapp_channel_status"] | null
        }
        Relationships: []
      }
      v_ai_draft_ab: {
        Row: {
          abs_char_delta: number | null
          contact_id: string | null
          conversation_id: string | null
          created_at: string | null
          got_reply: boolean | null
          id: string | null
          message_id: string | null
          reply_within_hours: number | null
          tenant_id: string | null
          user_id: string | null
          was_edited: boolean | null
        }
        Insert: {
          abs_char_delta?: never
          contact_id?: string | null
          conversation_id?: string | null
          created_at?: string | null
          got_reply?: never
          id?: string | null
          message_id?: string | null
          reply_within_hours?: never
          tenant_id?: string | null
          user_id?: string | null
          was_edited?: never
        }
        Update: {
          abs_char_delta?: never
          contact_id?: string | null
          conversation_id?: string | null
          created_at?: string | null
          got_reply?: never
          id?: string | null
          message_id?: string | null
          reply_within_hours?: never
          tenant_id?: string | null
          user_id?: string | null
          was_edited?: never
        }
        Relationships: []
      }
    }
    Functions: {
      accept_invitation: { Args: { _token: string }; Returns: Json }
      advance_deal_to_contacted: {
        Args: { _deal_id: string; _reason: string }
        Returns: boolean
      }
      advance_deal_to_stage: {
        Args: { _deal_id: string; _pattern: string; _reason: string }
        Returns: boolean
      }
      agent_status_heartbeat: { Args: never; Returns: Json }
      agent_status_is_admin: {
        Args: { _tenant: string; _uid: string }
        Returns: boolean
      }
      agent_status_is_supervisor: {
        Args: { _tenant: string; _uid: string }
        Returns: boolean
      }
      ai_cleanup_old_data: { Args: never; Returns: undefined }
      ai_recompute_next_run: { Args: { p_agent_id: string }; Returns: string }
      ai_run_due_agents: { Args: never; Returns: number }
      apply_pipeline_stage_rules: {
        Args: {
          p_deal_id: string
          p_event_filters?: Json
          p_event_type: Database["public"]["Enums"]["pipeline_stage_trigger_event"]
        }
        Returns: boolean
      }
      audit_can_manage_tenant: {
        Args: { _tenant_id: string }
        Returns: boolean
      }
      bootstrap_platform_owner: { Args: { _email: string }; Returns: undefined }
      can_manage_documents: {
        Args: { _tenant_id: string; _user_id: string }
        Returns: boolean
      }
      can_read_document_category: {
        Args: { _category_id: string; _user_id: string }
        Returns: boolean
      }
      change_tenant_member_role: {
        Args: {
          p_role: Database["public"]["Enums"]["app_role"]
          p_tenant_id: string
          p_user_id: string
        }
        Returns: undefined
      }
      claim_call_analysis: {
        Args: {
          p_call_id: string
          p_fingerprint: string
          p_manual?: boolean
          p_tenant_id: string
        }
        Returns: Json
      }
      close_recurrence_from_deal: { Args: { _deal_id: string }; Returns: Json }
      contact_last_inbound: {
        Args: { _contact_ids: string[]; _tenant_id: string }
        Returns: {
          contact_id: string
          last_inbound: string
        }[]
      }
      deal_auto_name: {
        Args: { _at: string; _category: string; _freq: number }
        Returns: string
      }
      delete_pipeline_stage: {
        Args: {
          _outcome_action?: string
          _stage_id: string
          _target_stage_id?: string
        }
        Returns: Json
      }
      downgrade_expired_trials: { Args: never; Returns: number }
      email_is_supervisor: {
        Args: { _tenant_id: string; _user_id: string }
        Returns: boolean
      }
      ensure_recurrence_subscription: {
        Args: { _deal_id: string }
        Returns: string
      }
      generate_recurring_expenses: { Args: never; Returns: number }
      get_invitation_public: { Args: { _token: string }; Returns: Json }
      get_user_profitability: {
        Args: {
          _month: number
          _tenant_id: string
          _user_id: string
          _year: number
        }
        Returns: {
          expenses: number
          margin_amount: number
          margin_pct: number
          revenue: number
        }[]
      }
      get_user_run_rate: {
        Args: {
          _month: number
          _tenant_id: string
          _user_id: string
          _year: number
        }
        Returns: {
          assigned_goal: number
          forecast_pct: number
          open_amount: number
          run_rate_pct: number
          won_amount: number
        }[]
      }
      get_user_tenant: { Args: { _user_id: string }; Returns: string }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      has_tenant_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _tenant_id: string
          _user_id: string
        }
        Returns: boolean
      }
      is_org_member: {
        Args: { _org_id: string; _user_id: string }
        Returns: boolean
      }
      is_org_owner: {
        Args: { _org_id: string; _user_id: string }
        Returns: boolean
      }
      is_platform: { Args: { _user_id: string }; Returns: boolean }
      is_rep_only: {
        Args: { _tenant_id: string; _user_id: string }
        Returns: boolean
      }
      mark_silent_deals: { Args: never; Returns: number }
      open_deal_for_contact: { Args: { _contact_id: string }; Returns: string }
      org_tenant_count: { Args: { _org_id: string }; Returns: number }
      pending_human_attention: {
        Args: never
        Returns: {
          agent_name: string
          channel: string
          contact_id: string
          contact_name: string
          conversation_id: string
          deal_id: string
          handoff_at: string
          owner_id: string
          owner_name: string
          reason: string
          session_id: string
        }[]
      }
      pipeline_stage_impact: {
        Args: { _stage_id: string }
        Returns: {
          deals_count: number
          outcomes_count: number
          outcomes_targeting_count: number
          rules_count: number
        }[]
      }
      profile_opportunity_values: {
        Args: { p_fields: Json; p_tenant: string }
        Returns: Json
      }
      reassign_contact_atomic: {
        Args: { p_contact_id: string; p_new_owner_id: string }
        Returns: undefined
      }
      recent_acted_suggestion: {
        Args: { _entity_id: string; _entity_type: string; _tenant_id: string }
        Returns: string
      }
      recurrence_fill_horizon: {
        Args: { _subscription_id: string }
        Returns: number
      }
      rep_owns_contact: {
        Args: { _contact_id: string; _user_id: string }
        Returns: boolean
      }
      rep_owns_conversation: {
        Args: { _conversation_id: string; _user_id: string }
        Returns: boolean
      }
      run_import_batch: {
        Args: { _batch_id: string; _historical?: boolean }
        Returns: Json
      }
      search_contacts_fuzzy: {
        Args: {
          _limit?: number
          _owner_id?: string
          _q: string
          _tenant_id: string
        }
        Returns: {
          company: string
          id: string
          name: string
          phone: string
          score: number
          status: string
        }[]
      }
      seed_agent_status_reasons: {
        Args: { _tenant: string }
        Returns: undefined
      }
      seed_default_activity_outcomes: {
        Args: { _pipeline_id: string; _tenant_id: string }
        Returns: number
      }
      seed_default_ai_agents: {
        Args: { _tenant_id: string }
        Returns: undefined
      }
      seed_default_deal_diagnostics: {
        Args: { _tenant_id: string }
        Returns: undefined
      }
      seed_pipeline_template: {
        Args: {
          p_pipeline_id: string
          p_template_name: string
          p_tenant_id: string
        }
        Returns: undefined
      }
      set_agent_status: {
        Args: { _cause?: string; _reason_id: string; _user_id?: string }
        Returns: Json
      }
      show_limit: { Args: never; Returns: number }
      show_trgm: { Args: { "": string }; Returns: string[] }
      suggest_goal_split: {
        Args: {
          _dimension: string
          _dimension_value_text: string
          _dimension_value_uuid: string
          _tenant_id: string
          _user_ids: string[]
        }
        Returns: {
          share_percent: number
          user_id: string
        }[]
      }
      tenant_active_users: { Args: { _tenant_id: string }; Returns: number }
      trial_days_left: { Args: { _tenant_id: string }; Returns: number }
      user_can_use_tenant: {
        Args: { _tenant_id: string; _user_id: string }
        Returns: boolean
      }
      wa_charge_conversation: {
        Args: {
          _category?: string
          _channel_id: string
          _contact_id: string
          _conversation_id: string
          _direction?: string
          _tenant_id: string
        }
        Returns: Json
      }
      wa_grant_extra_attempt: { Args: { _contact_id: string }; Returns: Json }
      wa_is_spend_manager: {
        Args: { _tenant_id: string; _user_id: string }
        Returns: boolean
      }
      wa_open_window: {
        Args: { _contact_id: string; _tenant_id: string }
        Returns: string
      }
      wa_refund_last_charge: {
        Args: { _contact_id: string; _tenant_id: string }
        Returns: boolean
      }
      wa_request_extra_attempt: {
        Args: { _contact_id: string }
        Returns: number
      }
      wa_template_policy_check: {
        Args: {
          _bot?: boolean
          _contact_id: string
          _tenant_id: string
          _user_id?: string
        }
        Returns: Json
      }
      whatsapp_clients_channel_ready: { Args: never; Returns: boolean }
      whatsapp_conversation_channel_ready: {
        Args: { p_conversation_id: string }
        Returns: boolean
      }
    }
    Enums: {
      activity_type:
        | "wa_sent"
        | "wa_received"
        | "note"
        | "deal"
        | "task"
        | "call"
        | "meeting"
        | "email"
        | "manual"
      app_role:
        | "super_admin"
        | "tenant_admin"
        | "sales_manager"
        | "sales_rep"
        | "platform_owner"
        | "platform_staff"
        | "org_owner"
        | "org_member"
        | "tenant_owner"
      contact_lifecycle:
        | "prospecto"
        | "cliente"
        | "cliente_inactivo"
        | "inactivo"
      conversation_status: "Nuevo" | "En atención" | "Esperando" | "Resuelto"
      lead_source: "WhatsApp" | "Formulario web" | "Referido" | "Manual"
      message_direction: "inbound" | "outbound"
      message_type: "text" | "image" | "document" | "audio" | "location"
      notification_category: "operational" | "ai" | "system"
      notification_severity: "info" | "success" | "warning" | "danger"
      pipeline_stage_trigger_event:
        | "message_received"
        | "payment_received"
        | "activity_completed"
        | "task_completed"
      tag_family: "temperature" | "cycle" | "special"
      whatsapp_channel_kind: "clients" | "team"
      whatsapp_channel_status: "pending" | "connected" | "error" | "disabled"
      whatsapp_command_status:
        | "pending_confirmation"
        | "executed"
        | "rejected"
        | "failed"
      whatsapp_permission_level: "read" | "write_light" | "write_strong"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      activity_type: [
        "wa_sent",
        "wa_received",
        "note",
        "deal",
        "task",
        "call",
        "meeting",
        "email",
        "manual",
      ],
      app_role: [
        "super_admin",
        "tenant_admin",
        "sales_manager",
        "sales_rep",
        "platform_owner",
        "platform_staff",
        "org_owner",
        "org_member",
        "tenant_owner",
      ],
      contact_lifecycle: [
        "prospecto",
        "cliente",
        "cliente_inactivo",
        "inactivo",
      ],
      conversation_status: ["Nuevo", "En atención", "Esperando", "Resuelto"],
      lead_source: ["WhatsApp", "Formulario web", "Referido", "Manual"],
      message_direction: ["inbound", "outbound"],
      message_type: ["text", "image", "document", "audio", "location"],
      notification_category: ["operational", "ai", "system"],
      notification_severity: ["info", "success", "warning", "danger"],
      pipeline_stage_trigger_event: [
        "message_received",
        "payment_received",
        "activity_completed",
        "task_completed",
      ],
      tag_family: ["temperature", "cycle", "special"],
      whatsapp_channel_kind: ["clients", "team"],
      whatsapp_channel_status: ["pending", "connected", "error", "disabled"],
      whatsapp_command_status: [
        "pending_confirmation",
        "executed",
        "rejected",
        "failed",
      ],
      whatsapp_permission_level: ["read", "write_light", "write_strong"],
    },
  },
} as const
