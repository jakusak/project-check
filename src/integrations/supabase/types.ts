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
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      app_settings: {
        Row: {
          id: string
          key: string
          updated_at: string
          updated_by: string | null
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          id?: string
          key: string
          updated_at?: string
          updated_by?: string | null
          value: NonNullable<Json>
        }
        Update: {
          id?: string
          key?: string
          updated_at?: string
          updated_by?: string | null
          value?: NonNullable<Json>
        }
        Relationships: []
      }
      bike_assignments: {
        Row: {
          assigned_by_user_id: string
          bike_sku: string
          bike_unique_id: string
          created_at: string
          equipment_item_id: string | null
          guest_reservation_id: string
          id: string
          notes: string | null
          returned_at: string | null
          status: string
          trip_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assigned_by_user_id: string
          bike_sku: string
          bike_unique_id: string
          created_at?: string
          equipment_item_id?: string | null
          guest_reservation_id: string
          id?: string
          notes?: string | null
          returned_at?: string | null
          status?: string
          trip_id: string
          updated_at?: string
        }
        Update: {
          assigned_by_user_id?: string
          bike_sku?: string
          bike_unique_id?: string
          created_at?: string
          equipment_item_id?: string | null
          guest_reservation_id?: string
          id?: string
          notes?: string | null
          returned_at?: string | null
          status?: string
          trip_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "bike_assignments_equipment_item_id_fkey"
            columns: ["equipment_item_id"]
            isOneToOne: false
            referencedRelation: "equipment_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bike_assignments_guest_reservation_id_fkey"
            columns: ["guest_reservation_id"]
            isOneToOne: false
            referencedRelation: "guest_reservations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bike_assignments_trip_id_fkey"
            columns: ["trip_id"]
            isOneToOne: false
            referencedRelation: "trips"
            referencedColumns: ["id"]
          },
        ]
      }
      broken_item_reports: {
        Row: {
          created_at: string
          created_by_user_id: string
          description: string
          equipment_item_id: string | null
          id: string
          location_name: string
          ops_area: string
          photo_path: string | null
          severity: Database["public"]["Enums"]["broken_item_severity"]
          sku: string
          status: Database["public"]["Enums"]["broken_item_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by_user_id: string
          description: string
          equipment_item_id?: string | null
          id?: string
          location_name: string
          ops_area: string
          photo_path?: string | null
          severity?: Database["public"]["Enums"]["broken_item_severity"]
          sku: string
          status?: Database["public"]["Enums"]["broken_item_status"]
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by_user_id?: string
          description?: string
          equipment_item_id?: string | null
          id?: string
          location_name?: string
          ops_area?: string
          photo_path?: string | null
          severity?: Database["public"]["Enums"]["broken_item_severity"]
          sku?: string
          status?: Database["public"]["Enums"]["broken_item_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "broken_item_reports_equipment_item_id_fkey"
            columns: ["equipment_item_id"]
            isOneToOne: false
            referencedRelation: "equipment_items"
            referencedColumns: ["id"]
          },
        ]
      }
      cycle_count_events: {
        Row: {
          actor_user_id: string
          created_at: string
          cycle_count_id: string
          event_notes: string | null
          event_type: string
          id: string
          new_values: Json | null
          old_values: Json | null
        }
        ComputedFields: never
        Insert: {
          actor_user_id: string
          created_at?: string
          cycle_count_id: string
          event_notes?: string | null
          event_type: string
          id?: string
          new_values?: Json | null
          old_values?: Json | null
        }
        Update: {
          actor_user_id?: string
          created_at?: string
          cycle_count_id?: string
          event_notes?: string | null
          event_type?: string
          id?: string
          new_values?: Json | null
          old_values?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "cycle_count_events_cycle_count_id_fkey"
            columns: ["cycle_count_id"]
            isOneToOne: false
            referencedRelation: "cycle_counts"
            referencedColumns: ["id"]
          },
        ]
      }
      cycle_count_lines: {
        Row: {
          created_at: string
          cycle_count_id: string
          equipment_item_id: string | null
          id: string
          notes: string | null
          photo_path: string | null
          recorded_qty: number
          sku: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          cycle_count_id: string
          equipment_item_id?: string | null
          id?: string
          notes?: string | null
          photo_path?: string | null
          recorded_qty: number
          sku: string
        }
        Update: {
          created_at?: string
          cycle_count_id?: string
          equipment_item_id?: string | null
          id?: string
          notes?: string | null
          photo_path?: string | null
          recorded_qty?: number
          sku?: string
        }
        Relationships: [
          {
            foreignKeyName: "cycle_count_lines_cycle_count_id_fkey"
            columns: ["cycle_count_id"]
            isOneToOne: false
            referencedRelation: "cycle_counts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cycle_count_lines_equipment_item_id_fkey"
            columns: ["equipment_item_id"]
            isOneToOne: false
            referencedRelation: "equipment_items"
            referencedColumns: ["id"]
          },
        ]
      }
      cycle_counts: {
        Row: {
          created_at: string
          created_by_user_id: string
          id: string
          location_name: string
          ops_area: string
          rejection_note: string | null
          status: Database["public"]["Enums"]["cycle_count_status"]
          updated_at: string
          validated_at: string | null
          validated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by_user_id: string
          id?: string
          location_name: string
          ops_area: string
          rejection_note?: string | null
          status?: Database["public"]["Enums"]["cycle_count_status"]
          updated_at?: string
          validated_at?: string | null
          validated_by?: string | null
        }
        Update: {
          created_at?: string
          created_by_user_id?: string
          id?: string
          location_name?: string
          ops_area?: string
          rejection_note?: string | null
          status?: Database["public"]["Enums"]["cycle_count_status"]
          updated_at?: string
          validated_at?: string | null
          validated_by?: string | null
        }
        Relationships: []
      }
      equipment_items: {
        Row: {
          availability: boolean
          category: string
          created_at: string
          id: string
          image_url: string | null
          name: string
          regions: string[] | null
          sku: string
        }
        ComputedFields: never
        Insert: {
          availability?: boolean
          category: string
          created_at?: string
          id?: string
          image_url?: string | null
          name: string
          regions?: string[] | null
          sku: string
        }
        Update: {
          availability?: boolean
          category?: string
          created_at?: string
          id?: string
          image_url?: string | null
          name?: string
          regions?: string[] | null
          sku?: string
        }
        Relationships: []
      }
      equipment_request_events: {
        Row: {
          actor_user_id: string
          created_at: string
          event_notes: string | null
          event_type: string
          id: string
          new_values: Json | null
          old_values: Json | null
          request_id: string
        }
        ComputedFields: never
        Insert: {
          actor_user_id: string
          created_at?: string
          event_notes?: string | null
          event_type: string
          id?: string
          new_values?: Json | null
          old_values?: Json | null
          request_id: string
        }
        Update: {
          actor_user_id?: string
          created_at?: string
          event_notes?: string | null
          event_type?: string
          id?: string
          new_values?: Json | null
          old_values?: Json | null
          request_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "equipment_request_events_request_id_fkey"
            columns: ["request_id"]
            isOneToOne: false
            referencedRelation: "equipment_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      equipment_request_line_items: {
        Row: {
          approval_status: string | null
          approved_at: string | null
          approved_by: string | null
          decline_reason: string | null
          equipment_id: string
          id: string
          modified_by_opx: string | null
          original_quantity: number | null
          quantity: number
          reason: string | null
          request_id: string
        }
        ComputedFields: never
        Insert: {
          approval_status?: string | null
          approved_at?: string | null
          approved_by?: string | null
          decline_reason?: string | null
          equipment_id: string
          id?: string
          modified_by_opx?: string | null
          original_quantity?: number | null
          quantity: number
          reason?: string | null
          request_id: string
        }
        Update: {
          approval_status?: string | null
          approved_at?: string | null
          approved_by?: string | null
          decline_reason?: string | null
          equipment_id?: string
          id?: string
          modified_by_opx?: string | null
          original_quantity?: number | null
          quantity?: number
          reason?: string | null
          request_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "equipment_request_line_items_equipment_id_fkey"
            columns: ["equipment_id"]
            isOneToOne: false
            referencedRelation: "equipment_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "equipment_request_line_items_request_id_fkey"
            columns: ["request_id"]
            isOneToOne: false
            referencedRelation: "equipment_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      equipment_requests: {
        Row: {
          created_at: string
          delivery_region: string
          hub: string | null
          id: string
          notes: string | null
          ops_area: string | null
          opx_notes: string | null
          opx_reviewed_at: string | null
          opx_reviewed_by: string | null
          opx_status: string | null
          rationale: string | null
          required_by_date: string
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          delivery_region: string
          hub?: string | null
          id?: string
          notes?: string | null
          ops_area?: string | null
          opx_notes?: string | null
          opx_reviewed_at?: string | null
          opx_reviewed_by?: string | null
          opx_status?: string | null
          rationale?: string | null
          required_by_date: string
          status?: string
          user_id: string
        }
        Update: {
          created_at?: string
          delivery_region?: string
          hub?: string | null
          id?: string
          notes?: string | null
          ops_area?: string | null
          opx_notes?: string | null
          opx_reviewed_at?: string | null
          opx_reviewed_by?: string | null
          opx_status?: string | null
          rationale?: string | null
          required_by_date?: string
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      facility_contractors: {
        Row: {
          company_name: string
          contact_name: string | null
          email: string | null
          hub: string
          id: string
          notes: string | null
          phone: string | null
          trade: string | null
        }
        ComputedFields: never
        Insert: {
          company_name: string
          contact_name?: string | null
          email?: string | null
          hub: string
          id?: string
          notes?: string | null
          phone?: string | null
          trade?: string | null
        }
        Update: {
          company_name?: string
          contact_name?: string | null
          email?: string | null
          hub?: string
          id?: string
          notes?: string | null
          phone?: string | null
          trade?: string | null
        }
        Relationships: []
      }
      facility_dependencies: {
        Row: {
          depends_on_milestone_id: string | null
          depends_on_project_id: string | null
          id: string
          note: string | null
          project_id: string
        }
        ComputedFields: never
        Insert: {
          depends_on_milestone_id?: string | null
          depends_on_project_id?: string | null
          id?: string
          note?: string | null
          project_id: string
        }
        Update: {
          depends_on_milestone_id?: string | null
          depends_on_project_id?: string | null
          id?: string
          note?: string | null
          project_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "facility_dependencies_depends_on_milestone_id_fkey"
            columns: ["depends_on_milestone_id"]
            isOneToOne: false
            referencedRelation: "facility_milestones"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "facility_dependencies_depends_on_project_id_fkey"
            columns: ["depends_on_project_id"]
            isOneToOne: false
            referencedRelation: "facility_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "facility_dependencies_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "facility_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      facility_editors: {
        Row: {
          hub: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          hub: string
          user_id: string
        }
        Update: {
          hub?: string
          user_id?: string
        }
        Relationships: []
      }
      facility_milestones: {
        Row: {
          done: boolean
          done_date: string | null
          due_date: string | null
          id: string
          notes: string | null
          owner_id: string | null
          project_id: string
          sort_order: number
          title: string
          type: string
        }
        ComputedFields: never
        Insert: {
          done?: boolean
          done_date?: string | null
          due_date?: string | null
          id?: string
          notes?: string | null
          owner_id?: string | null
          project_id: string
          sort_order?: number
          title: string
          type?: string
        }
        Update: {
          done?: boolean
          done_date?: string | null
          due_date?: string | null
          id?: string
          notes?: string | null
          owner_id?: string | null
          project_id?: string
          sort_order?: number
          title?: string
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "facility_milestones_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "ops_team_members"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "facility_milestones_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "facility_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      facility_project_files: {
        Row: {
          created_at: string
          file_path: string
          id: string
          label: string
          project_id: string
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          file_path: string
          id?: string
          label: string
          project_id: string
          uploaded_by?: string | null
        }
        Update: {
          created_at?: string
          file_path?: string
          id?: string
          label?: string
          project_id?: string
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "facility_project_files_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "facility_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      facility_project_updates: {
        Row: {
          author_id: string | null
          created_at: string
          id: string
          kind: string
          project_id: string
          text: string
        }
        ComputedFields: never
        Insert: {
          author_id?: string | null
          created_at?: string
          id?: string
          kind?: string
          project_id: string
          text: string
        }
        Update: {
          author_id?: string | null
          created_at?: string
          id?: string
          kind?: string
          project_id?: string
          text?: string
        }
        Relationships: [
          {
            foreignKeyName: "facility_project_updates_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "facility_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      facility_projects: {
        Row: {
          co_owner_id: string | null
          completed_date: string | null
          contractor_id: string | null
          created_at: string
          decision_needed: boolean
          decision_note: string | null
          health: string
          health_note: string | null
          hub: string
          id: string
          last_reviewed_at: string | null
          next_step: string | null
          owner_id: string | null
          priority: string
          site: string | null
          start_date: string | null
          status: string
          summary: string | null
          target_date: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          co_owner_id?: string | null
          completed_date?: string | null
          contractor_id?: string | null
          created_at?: string
          decision_needed?: boolean
          decision_note?: string | null
          health?: string
          health_note?: string | null
          hub: string
          id?: string
          last_reviewed_at?: string | null
          next_step?: string | null
          owner_id?: string | null
          priority?: string
          site?: string | null
          start_date?: string | null
          status?: string
          summary?: string | null
          target_date?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          co_owner_id?: string | null
          completed_date?: string | null
          contractor_id?: string | null
          created_at?: string
          decision_needed?: boolean
          decision_note?: string | null
          health?: string
          health_note?: string | null
          hub?: string
          id?: string
          last_reviewed_at?: string | null
          next_step?: string | null
          owner_id?: string | null
          priority?: string
          site?: string | null
          start_date?: string | null
          status?: string
          summary?: string | null
          target_date?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "facility_projects_co_owner_id_fkey"
            columns: ["co_owner_id"]
            isOneToOne: false
            referencedRelation: "ops_team_members"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "facility_projects_contractor_id_fkey"
            columns: ["contractor_id"]
            isOneToOne: false
            referencedRelation: "facility_contractors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "facility_projects_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "ops_team_members"
            referencedColumns: ["id"]
          },
        ]
      }
      facility_weekly_notes: {
        Row: {
          author: string | null
          text: string
          updated_at: string
          week_start: string
        }
        ComputedFields: never
        Insert: {
          author?: string | null
          text?: string
          updated_at?: string
          week_start: string
        }
        Update: {
          author?: string | null
          text?: string
          updated_at?: string
          week_start?: string
        }
        Relationships: []
      }
      fleet_access_allowlist: {
        Row: {
          added_by: string | null
          created_at: string
          id: string
          notes: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          added_by?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          user_id: string
        }
        Update: {
          added_by?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          user_id?: string
        }
        Relationships: []
      }
      fleet_audit_log: {
        Row: {
          action: string
          actor_user_id: string | null
          created_at: string
          entity_id: string
          entity_type: string
          id: string
          new_values: Json | null
          notes: string | null
          old_values: Json | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_user_id?: string | null
          created_at?: string
          entity_id: string
          entity_type: string
          id?: string
          new_values?: Json | null
          notes?: string | null
          old_values?: Json | null
        }
        Update: {
          action?: string
          actor_user_id?: string | null
          created_at?: string
          entity_id?: string
          entity_type?: string
          id?: string
          new_values?: Json | null
          notes?: string | null
          old_values?: Json | null
        }
        Relationships: []
      }
      fleet_drivers: {
        Row: {
          country: string | null
          created_at: string
          email: string | null
          employment_type: string | null
          id: string
          is_active: boolean
          name: string
          notes: string | null
          phone: string | null
          region: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          country?: string | null
          created_at?: string
          email?: string | null
          employment_type?: string | null
          id?: string
          is_active?: boolean
          name: string
          notes?: string | null
          phone?: string | null
          region?: string | null
          updated_at?: string
        }
        Update: {
          country?: string | null
          created_at?: string
          email?: string | null
          employment_type?: string | null
          id?: string
          is_active?: boolean
          name?: string
          notes?: string | null
          phone?: string | null
          region?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      fleet_notice_emails: {
        Row: {
          body: string
          created_at: string
          created_by: string | null
          id: string
          notice_id: string
          recipient_email: string
          recipient_name: string | null
          sent_at: string | null
          status: string
          subject: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          created_by?: string | null
          id?: string
          notice_id: string
          recipient_email: string
          recipient_name?: string | null
          sent_at?: string | null
          status?: string
          subject: string
          updated_at?: string
        }
        Update: {
          body?: string
          created_at?: string
          created_by?: string | null
          id?: string
          notice_id?: string
          recipient_email?: string
          recipient_name?: string | null
          sent_at?: string | null
          status?: string
          subject?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "fleet_notice_emails_notice_id_fkey"
            columns: ["notice_id"]
            isOneToOne: false
            referencedRelation: "fleet_notices"
            referencedColumns: ["id"]
          },
        ]
      }
      fleet_notice_files: {
        Row: {
          created_at: string
          file_name: string
          file_path: string
          file_type: string
          id: string
          is_primary: boolean | null
          notice_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          file_name: string
          file_path: string
          file_type: string
          id?: string
          is_primary?: boolean | null
          notice_id: string
        }
        Update: {
          created_at?: string
          file_name?: string
          file_path?: string
          file_type?: string
          id?: string
          is_primary?: boolean | null
          notice_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "fleet_notice_files_notice_id_fkey"
            columns: ["notice_id"]
            isOneToOne: false
            referencedRelation: "fleet_notices"
            referencedColumns: ["id"]
          },
        ]
      }
      fleet_notices: {
        Row: {
          confidence_overall: number | null
          country: string | null
          created_at: string
          created_by: string | null
          currency: string | null
          deadline_date: string | null
          dispute_date: string | null
          dispute_notes: string | null
          dispute_reason: string | null
          document_source: string | null
          driver_claims_paid: boolean
          driver_claims_paid_at: string | null
          driver_claims_paid_note: string | null
          driver_id: string | null
          field_confidence_map: Json | null
          finance_verified_at: string | null
          finance_verified_by: string | null
          fine_amount: number | null
          id: string
          issuing_authority: string | null
          language_detected: string | null
          license_plate: string | null
          notes_internal: string | null
          notice_type: Database["public"]["Enums"]["fleet_notice_type"]
          paid_amount: number | null
          paid_date: string | null
          payment_method: string | null
          raw_extracted_text: string | null
          received_date: string
          reference_number: string | null
          status: Database["public"]["Enums"]["fleet_notice_status"]
          tags: string[] | null
          unit_or_trip_id: string | null
          updated_at: string
          vehicle_id: string | null
          violation_datetime: string | null
          violation_location: string | null
        }
        ComputedFields: never
        Insert: {
          confidence_overall?: number | null
          country?: string | null
          created_at?: string
          created_by?: string | null
          currency?: string | null
          deadline_date?: string | null
          dispute_date?: string | null
          dispute_notes?: string | null
          dispute_reason?: string | null
          document_source?: string | null
          driver_claims_paid?: boolean
          driver_claims_paid_at?: string | null
          driver_claims_paid_note?: string | null
          driver_id?: string | null
          field_confidence_map?: Json | null
          finance_verified_at?: string | null
          finance_verified_by?: string | null
          fine_amount?: number | null
          id?: string
          issuing_authority?: string | null
          language_detected?: string | null
          license_plate?: string | null
          notes_internal?: string | null
          notice_type?: Database["public"]["Enums"]["fleet_notice_type"]
          paid_amount?: number | null
          paid_date?: string | null
          payment_method?: string | null
          raw_extracted_text?: string | null
          received_date?: string
          reference_number?: string | null
          status?: Database["public"]["Enums"]["fleet_notice_status"]
          tags?: string[] | null
          unit_or_trip_id?: string | null
          updated_at?: string
          vehicle_id?: string | null
          violation_datetime?: string | null
          violation_location?: string | null
        }
        Update: {
          confidence_overall?: number | null
          country?: string | null
          created_at?: string
          created_by?: string | null
          currency?: string | null
          deadline_date?: string | null
          dispute_date?: string | null
          dispute_notes?: string | null
          dispute_reason?: string | null
          document_source?: string | null
          driver_claims_paid?: boolean
          driver_claims_paid_at?: string | null
          driver_claims_paid_note?: string | null
          driver_id?: string | null
          field_confidence_map?: Json | null
          finance_verified_at?: string | null
          finance_verified_by?: string | null
          fine_amount?: number | null
          id?: string
          issuing_authority?: string | null
          language_detected?: string | null
          license_plate?: string | null
          notes_internal?: string | null
          notice_type?: Database["public"]["Enums"]["fleet_notice_type"]
          paid_amount?: number | null
          paid_date?: string | null
          payment_method?: string | null
          raw_extracted_text?: string | null
          received_date?: string
          reference_number?: string | null
          status?: Database["public"]["Enums"]["fleet_notice_status"]
          tags?: string[] | null
          unit_or_trip_id?: string | null
          updated_at?: string
          vehicle_id?: string | null
          violation_datetime?: string | null
          violation_location?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fleet_notices_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "fleet_drivers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fleet_notices_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "fleet_vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      fleet_settings: {
        Row: {
          id: string
          key: string
          updated_at: string
          updated_by: string | null
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          id?: string
          key: string
          updated_at?: string
          updated_by?: string | null
          value: NonNullable<Json>
        }
        Update: {
          id?: string
          key?: string
          updated_at?: string
          updated_by?: string | null
          value?: NonNullable<Json>
        }
        Relationships: []
      }
      fleet_vehicle_assignments: {
        Row: {
          created_at: string
          created_by: string | null
          driver_id: string
          end_datetime: string | null
          id: string
          source: string | null
          start_datetime: string
          unit_or_trip_id: string | null
          vehicle_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          driver_id: string
          end_datetime?: string | null
          id?: string
          source?: string | null
          start_datetime: string
          unit_or_trip_id?: string | null
          vehicle_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          driver_id?: string
          end_datetime?: string | null
          id?: string
          source?: string | null
          start_datetime?: string
          unit_or_trip_id?: string | null
          vehicle_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "fleet_vehicle_assignments_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "fleet_drivers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fleet_vehicle_assignments_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "fleet_vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      fleet_vehicles: {
        Row: {
          backroads_van_number: string | null
          country_base: string | null
          created_at: string
          fleet_type: string
          id: string
          is_active: boolean
          license_plate: string
          make: string | null
          model: string | null
          notes: string | null
          updated_at: string
          vendor: string | null
          vin: string | null
          year: number | null
        }
        ComputedFields: never
        Insert: {
          backroads_van_number?: string | null
          country_base?: string | null
          created_at?: string
          fleet_type?: string
          id?: string
          is_active?: boolean
          license_plate: string
          make?: string | null
          model?: string | null
          notes?: string | null
          updated_at?: string
          vendor?: string | null
          vin?: string | null
          year?: number | null
        }
        Update: {
          backroads_van_number?: string | null
          country_base?: string | null
          created_at?: string
          fleet_type?: string
          id?: string
          is_active?: boolean
          license_plate?: string
          make?: string | null
          model?: string | null
          notes?: string | null
          updated_at?: string
          vendor?: string | null
          vin?: string | null
          year?: number | null
        }
        Relationships: []
      }
      guest_reservations: {
        Row: {
          bike_size: string | null
          created_at: string
          guest_name: string
          id: string
          notes: string | null
          reservation_code: string | null
          trip_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bike_size?: string | null
          created_at?: string
          guest_name: string
          id?: string
          notes?: string | null
          reservation_code?: string | null
          trip_id: string
          updated_at?: string
        }
        Update: {
          bike_size?: string | null
          created_at?: string
          guest_name?: string
          id?: string
          notes?: string | null
          reservation_code?: string | null
          trip_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "guest_reservations_trip_id_fkey"
            columns: ["trip_id"]
            isOneToOne: false
            referencedRelation: "trips"
            referencedColumns: ["id"]
          },
        ]
      }
      hub_admin_assignments: {
        Row: {
          assigned_by: string | null
          created_at: string
          hub: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assigned_by?: string | null
          created_at?: string
          hub: string
          id?: string
          user_id: string
        }
        Update: {
          assigned_by?: string | null
          created_at?: string
          hub?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      incident_review_comments: {
        Row: {
          comment: string
          created_at: string
          id: string
          incident_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          comment: string
          created_at?: string
          id?: string
          incident_id: string
          user_id: string
        }
        Update: {
          comment?: string
          created_at?: string
          id?: string
          incident_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "incident_review_comments_incident_id_fkey"
            columns: ["incident_id"]
            isOneToOne: false
            referencedRelation: "van_incidents"
            referencedColumns: ["id"]
          },
        ]
      }
      inventory_move_lines: {
        Row: {
          created_at: string
          equipment_item_id: string | null
          id: string
          move_id: string
          notes: string | null
          qty: number
          sku: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          equipment_item_id?: string | null
          id?: string
          move_id: string
          notes?: string | null
          qty: number
          sku: string
        }
        Update: {
          created_at?: string
          equipment_item_id?: string | null
          id?: string
          move_id?: string
          notes?: string | null
          qty?: number
          sku?: string
        }
        Relationships: [
          {
            foreignKeyName: "inventory_move_lines_equipment_item_id_fkey"
            columns: ["equipment_item_id"]
            isOneToOne: false
            referencedRelation: "equipment_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_move_lines_move_id_fkey"
            columns: ["move_id"]
            isOneToOne: false
            referencedRelation: "inventory_moves"
            referencedColumns: ["id"]
          },
        ]
      }
      inventory_moves: {
        Row: {
          cancelled_at: string | null
          completed_at: string | null
          created_at: string
          created_by_user_id: string
          id: string
          notes: string | null
          source_location_name: string
          source_ops_area: string
          status: string
          target_location_name: string
          target_ops_area: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cancelled_at?: string | null
          completed_at?: string | null
          created_at?: string
          created_by_user_id: string
          id?: string
          notes?: string | null
          source_location_name: string
          source_ops_area: string
          status?: string
          target_location_name: string
          target_ops_area: string
          updated_at?: string
        }
        Update: {
          cancelled_at?: string | null
          completed_at?: string | null
          created_at?: string
          created_by_user_id?: string
          id?: string
          notes?: string | null
          source_location_name?: string
          source_ops_area?: string
          status?: string
          target_location_name?: string
          target_ops_area?: string
          updated_at?: string
        }
        Relationships: []
      }
      inventory_sync_logs: {
        Row: {
          created_at: string | null
          error_message: string | null
          hub: string
          id: string
          item_id: string
          netsuite_transaction_id: string | null
          quantity: number
          request_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          error_message?: string | null
          hub: string
          id?: string
          item_id: string
          netsuite_transaction_id?: string | null
          quantity: number
          request_id: string
          status: string
        }
        Update: {
          created_at?: string | null
          error_message?: string | null
          hub?: string
          id?: string
          item_id?: string
          netsuite_transaction_id?: string | null
          quantity?: number
          request_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "inventory_sync_logs_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "equipment_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_sync_logs_request_id_fkey"
            columns: ["request_id"]
            isOneToOne: false
            referencedRelation: "equipment_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      maintenance_records: {
        Row: {
          broken_item_report_id: string | null
          completed_at: string | null
          created_at: string
          created_by_user_id: string
          equipment_item_id: string | null
          id: string
          maintenance_type: string
          notes: string | null
          photo_path: string | null
          sku: string
          status: Database["public"]["Enums"]["maintenance_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          broken_item_report_id?: string | null
          completed_at?: string | null
          created_at?: string
          created_by_user_id: string
          equipment_item_id?: string | null
          id?: string
          maintenance_type: string
          notes?: string | null
          photo_path?: string | null
          sku: string
          status?: Database["public"]["Enums"]["maintenance_status"]
          updated_at?: string
        }
        Update: {
          broken_item_report_id?: string | null
          completed_at?: string | null
          created_at?: string
          created_by_user_id?: string
          equipment_item_id?: string | null
          id?: string
          maintenance_type?: string
          notes?: string | null
          photo_path?: string | null
          sku?: string
          status?: Database["public"]["Enums"]["maintenance_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "maintenance_records_broken_item_report_id_fkey"
            columns: ["broken_item_report_id"]
            isOneToOne: false
            referencedRelation: "broken_item_reports"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "maintenance_records_equipment_item_id_fkey"
            columns: ["equipment_item_id"]
            isOneToOne: false
            referencedRelation: "equipment_items"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          created_at: string
          id: string
          link: string | null
          message: string
          read: boolean
          title: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          link?: string | null
          message: string
          read?: boolean
          title: string
          type?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          link?: string | null
          message?: string
          read?: boolean
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      ops_area_to_hub: {
        Row: {
          created_at: string | null
          hub: string
          id: string
          ops_area: string
          region: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          hub: string
          id?: string
          ops_area: string
          region?: string | null
        }
        Update: {
          created_at?: string | null
          hub?: string
          id?: string
          ops_area?: string
          region?: string | null
        }
        Relationships: []
      }
      ops_task_history: {
        Row: {
          changed_by: string | null
          changed_by_user_id: string | null
          created_at: string
          field_changed: string
          id: string
          new_value: string | null
          notes: string | null
          old_value: string | null
          task_id: string
        }
        ComputedFields: never
        Insert: {
          changed_by?: string | null
          changed_by_user_id?: string | null
          created_at?: string
          field_changed: string
          id?: string
          new_value?: string | null
          notes?: string | null
          old_value?: string | null
          task_id: string
        }
        Update: {
          changed_by?: string | null
          changed_by_user_id?: string | null
          created_at?: string
          field_changed?: string
          id?: string
          new_value?: string | null
          notes?: string | null
          old_value?: string | null
          task_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ops_task_history_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "ops_tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      ops_tasks: {
        Row: {
          actual_completion_date: string | null
          blocker_reason: string | null
          category: Database["public"]["Enums"]["ops_task_category"]
          completion_evidence: string | null
          created_at: string
          created_by_user_id: string | null
          definition_of_done: string | null
          description: string | null
          estimated_hours: number | null
          hub: string
          id: string
          location: string | null
          main_owner_id: string | null
          notes: string | null
          other_owner_id: string | null
          photo_paths: string[] | null
          planned_month: string | null
          planned_week: string | null
          planning_horizon: string | null
          priority: Database["public"]["Enums"]["ops_task_priority"]
          project_id: string | null
          recurring_frequency: Database["public"]["Enums"]["ops_recurring_frequency"]
          requested_by: string | null
          requested_due_date: string | null
          start_date: string | null
          status: Database["public"]["Enums"]["ops_task_status"]
          target_end_date: string | null
          task_mode: string | null
          title: string
          updated_at: string
          work_type: string | null
        }
        ComputedFields: never
        Insert: {
          actual_completion_date?: string | null
          blocker_reason?: string | null
          category?: Database["public"]["Enums"]["ops_task_category"]
          completion_evidence?: string | null
          created_at?: string
          created_by_user_id?: string | null
          definition_of_done?: string | null
          description?: string | null
          estimated_hours?: number | null
          hub?: string
          id?: string
          location?: string | null
          main_owner_id?: string | null
          notes?: string | null
          other_owner_id?: string | null
          photo_paths?: string[] | null
          planned_month?: string | null
          planned_week?: string | null
          planning_horizon?: string | null
          priority?: Database["public"]["Enums"]["ops_task_priority"]
          project_id?: string | null
          recurring_frequency?: Database["public"]["Enums"]["ops_recurring_frequency"]
          requested_by?: string | null
          requested_due_date?: string | null
          start_date?: string | null
          status?: Database["public"]["Enums"]["ops_task_status"]
          target_end_date?: string | null
          task_mode?: string | null
          title: string
          updated_at?: string
          work_type?: string | null
        }
        Update: {
          actual_completion_date?: string | null
          blocker_reason?: string | null
          category?: Database["public"]["Enums"]["ops_task_category"]
          completion_evidence?: string | null
          created_at?: string
          created_by_user_id?: string | null
          definition_of_done?: string | null
          description?: string | null
          estimated_hours?: number | null
          hub?: string
          id?: string
          location?: string | null
          main_owner_id?: string | null
          notes?: string | null
          other_owner_id?: string | null
          photo_paths?: string[] | null
          planned_month?: string | null
          planned_week?: string | null
          planning_horizon?: string | null
          priority?: Database["public"]["Enums"]["ops_task_priority"]
          project_id?: string | null
          recurring_frequency?: Database["public"]["Enums"]["ops_recurring_frequency"]
          requested_by?: string | null
          requested_due_date?: string | null
          start_date?: string | null
          status?: Database["public"]["Enums"]["ops_task_status"]
          target_end_date?: string | null
          task_mode?: string | null
          title?: string
          updated_at?: string
          work_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ops_tasks_main_owner_id_fkey"
            columns: ["main_owner_id"]
            isOneToOne: false
            referencedRelation: "ops_team_members"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ops_tasks_other_owner_id_fkey"
            columns: ["other_owner_id"]
            isOneToOne: false
            referencedRelation: "ops_team_members"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ops_tasks_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "facility_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      ops_team_members: {
        Row: {
          created_at: string
          email: string | null
          hub: string
          id: string
          is_active: boolean
          name: string
          role: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          hub?: string
          id?: string
          is_active?: boolean
          name: string
          role?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string | null
          hub?: string
          id?: string
          is_active?: boolean
          name?: string
          role?: string
          updated_at?: string
        }
        Relationships: []
      }
      opx_area_assignments: {
        Row: {
          assigned_by: string | null
          created_at: string
          id: string
          ops_area: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assigned_by?: string | null
          created_at?: string
          id?: string
          ops_area: string
          user_id: string
        }
        Update: {
          assigned_by?: string | null
          created_at?: string
          id?: string
          ops_area?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          email: string | null
          full_name: string | null
          id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          full_name?: string | null
          id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      supply_requests: {
        Row: {
          category: Database["public"]["Enums"]["supply_request_category"]
          created_at: string
          created_by_user_id: string | null
          hub: string
          id: string
          items: string
          notes: string | null
          planning_horizon: string | null
          priority: Database["public"]["Enums"]["supply_request_priority"]
          quantity: number
          requested_by: string
          status: Database["public"]["Enums"]["supply_request_status"]
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: Database["public"]["Enums"]["supply_request_category"]
          created_at?: string
          created_by_user_id?: string | null
          hub?: string
          id?: string
          items: string
          notes?: string | null
          planning_horizon?: string | null
          priority?: Database["public"]["Enums"]["supply_request_priority"]
          quantity?: number
          requested_by: string
          status?: Database["public"]["Enums"]["supply_request_status"]
          title: string
          updated_at?: string
        }
        Update: {
          category?: Database["public"]["Enums"]["supply_request_category"]
          created_at?: string
          created_by_user_id?: string | null
          hub?: string
          id?: string
          items?: string
          notes?: string | null
          planning_horizon?: string | null
          priority?: Database["public"]["Enums"]["supply_request_priority"]
          quantity?: number
          requested_by?: string
          status?: Database["public"]["Enums"]["supply_request_status"]
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      team_members: {
        Row: {
          created_at: string
          display_order: number | null
          id: string
          name: string
          photo_url: string | null
          team: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_order?: number | null
          id?: string
          name: string
          photo_url?: string | null
          team: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          display_order?: number | null
          id?: string
          name?: string
          photo_url?: string | null
          team?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      trips: {
        Row: {
          created_at: string
          end_date: string
          id: string
          ops_area: string | null
          start_date: string
          trip_code: string
          trip_name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          end_date: string
          id?: string
          ops_area?: string | null
          start_date: string
          trip_code: string
          trip_name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          end_date?: string
          id?: string
          ops_area?: string | null
          start_date?: string
          trip_code?: string
          trip_name?: string
          updated_at?: string
        }
        Relationships: []
      }
      unit_loads: {
        Row: {
          comment: string | null
          created_at: string
          extra: number | null
          family: string | null
          hub: string
          id: string
          load_date: string | null
          loader: string | null
          main: number | null
          no_van: number | null
          ops_area: string
          opx_flo: string | null
          support: number | null
          trailer_number: string | null
          unit: string
          unit_type: string | null
          updated_at: string
          van_number: string | null
        }
        ComputedFields: never
        Insert: {
          comment?: string | null
          created_at?: string
          extra?: number | null
          family?: string | null
          hub: string
          id?: string
          load_date?: string | null
          loader?: string | null
          main?: number | null
          no_van?: number | null
          ops_area: string
          opx_flo?: string | null
          support?: number | null
          trailer_number?: string | null
          unit: string
          unit_type?: string | null
          updated_at?: string
          van_number?: string | null
        }
        Update: {
          comment?: string | null
          created_at?: string
          extra?: number | null
          family?: string | null
          hub?: string
          id?: string
          load_date?: string | null
          loader?: string | null
          main?: number | null
          no_van?: number | null
          ops_area?: string
          opx_flo?: string | null
          support?: number | null
          trailer_number?: string | null
          unit?: string
          unit_type?: string | null
          updated_at?: string
          van_number?: string | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      van_incident_files: {
        Row: {
          created_at: string
          file_name: string
          file_path: string
          file_type: string
          id: string
          incident_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          file_name: string
          file_path: string
          file_type: string
          id?: string
          incident_id: string
        }
        Update: {
          created_at?: string
          file_name?: string
          file_path?: string
          file_type?: string
          id?: string
          incident_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "van_incident_files_incident_id_fkey"
            columns: ["incident_id"]
            isOneToOne: false
            referencedRelation: "van_incidents"
            referencedColumns: ["id"]
          },
        ]
      }
      van_incidents: {
        Row: {
          ai_analysis_notes: string | null
          ai_confidence: string | null
          ai_cost_bucket: string | null
          ai_damaged_components: string[] | null
          ai_severity: string | null
          created_at: string
          created_by_user_id: string
          description: string
          driver_incident_count_this_season: number | null
          email_sent_at: string | null
          final_email_content: Json | null
          fs_communication_status: string | null
          id: string
          incident_date: string
          incident_time: string
          internal_notes: string | null
          ld_communication_status: string | null
          ld_cost_bucket_override: string | null
          ld_draft_content: Json | null
          ld_draft_generated_at: string | null
          ld_draft_status: string | null
          ld_edited_draft: Json | null
          ld_email_sent_at: string | null
          ld_preventability_decision: string | null
          ld_review_comment: string | null
          ld_review_status: string | null
          ld_reviewed_at: string | null
          ld_reviewed_by: string | null
          license_plate: string
          location_text: string
          ops_admin_user_id: string | null
          ops_area: string
          ops_email_sent_at: string | null
          ops_email_sent_by: string | null
          status: Database["public"]["Enums"]["incident_status"]
          trip_id: string | null
          updated_at: string
          van_id: string
          vehicle_drivable: boolean | null
          vin: string
          was_towed: boolean | null
          weather: string
        }
        ComputedFields: never
        Insert: {
          ai_analysis_notes?: string | null
          ai_confidence?: string | null
          ai_cost_bucket?: string | null
          ai_damaged_components?: string[] | null
          ai_severity?: string | null
          created_at?: string
          created_by_user_id: string
          description: string
          driver_incident_count_this_season?: number | null
          email_sent_at?: string | null
          final_email_content?: Json | null
          fs_communication_status?: string | null
          id?: string
          incident_date: string
          incident_time: string
          internal_notes?: string | null
          ld_communication_status?: string | null
          ld_cost_bucket_override?: string | null
          ld_draft_content?: Json | null
          ld_draft_generated_at?: string | null
          ld_draft_status?: string | null
          ld_edited_draft?: Json | null
          ld_email_sent_at?: string | null
          ld_preventability_decision?: string | null
          ld_review_comment?: string | null
          ld_review_status?: string | null
          ld_reviewed_at?: string | null
          ld_reviewed_by?: string | null
          license_plate: string
          location_text: string
          ops_admin_user_id?: string | null
          ops_area: string
          ops_email_sent_at?: string | null
          ops_email_sent_by?: string | null
          status?: Database["public"]["Enums"]["incident_status"]
          trip_id?: string | null
          updated_at?: string
          van_id: string
          vehicle_drivable?: boolean | null
          vin: string
          was_towed?: boolean | null
          weather: string
        }
        Update: {
          ai_analysis_notes?: string | null
          ai_confidence?: string | null
          ai_cost_bucket?: string | null
          ai_damaged_components?: string[] | null
          ai_severity?: string | null
          created_at?: string
          created_by_user_id?: string
          description?: string
          driver_incident_count_this_season?: number | null
          email_sent_at?: string | null
          final_email_content?: Json | null
          fs_communication_status?: string | null
          id?: string
          incident_date?: string
          incident_time?: string
          internal_notes?: string | null
          ld_communication_status?: string | null
          ld_cost_bucket_override?: string | null
          ld_draft_content?: Json | null
          ld_draft_generated_at?: string | null
          ld_draft_status?: string | null
          ld_edited_draft?: Json | null
          ld_email_sent_at?: string | null
          ld_preventability_decision?: string | null
          ld_review_comment?: string | null
          ld_review_status?: string | null
          ld_reviewed_at?: string | null
          ld_reviewed_by?: string | null
          license_plate?: string
          location_text?: string
          ops_admin_user_id?: string | null
          ops_area?: string
          ops_email_sent_at?: string | null
          ops_email_sent_by?: string | null
          status?: Database["public"]["Enums"]["incident_status"]
          trip_id?: string | null
          updated_at?: string
          van_id?: string
          vehicle_drivable?: boolean | null
          vin?: string
          was_towed?: boolean | null
          weather?: string
        }
        Relationships: [
          {
            foreignKeyName: "van_incidents_created_by_user_id_fkey"
            columns: ["created_by_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "van_incidents_ld_reviewed_by_fkey"
            columns: ["ld_reviewed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "van_incidents_ops_admin_user_id_fkey"
            columns: ["ops_admin_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "van_incidents_ops_email_sent_by_fkey"
            columns: ["ops_email_sent_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      workforce_access_allowlist: {
        Row: {
          added_by: string | null
          created_at: string
          id: string
          notes: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          added_by?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          user_id: string
        }
        Update: {
          added_by?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          user_id?: string
        }
        Relationships: []
      }
      workforce_roles: {
        Row: {
          assigned_person_name: string | null
          color: string | null
          created_at: string
          department: string
          id: string
          is_active: boolean
          monthly_capacity_hours: number
          name: string
          notes: string | null
          ops_team_member_id: string | null
          updated_at: string
          vacation_weeks_per_year: number
        }
        ComputedFields: never
        Insert: {
          assigned_person_name?: string | null
          color?: string | null
          created_at?: string
          department?: string
          id?: string
          is_active?: boolean
          monthly_capacity_hours?: number
          name: string
          notes?: string | null
          ops_team_member_id?: string | null
          updated_at?: string
          vacation_weeks_per_year?: number
        }
        Update: {
          assigned_person_name?: string | null
          color?: string | null
          created_at?: string
          department?: string
          id?: string
          is_active?: boolean
          monthly_capacity_hours?: number
          name?: string
          notes?: string | null
          ops_team_member_id?: string | null
          updated_at?: string
          vacation_weeks_per_year?: number
        }
        Relationships: [
          {
            foreignKeyName: "workforce_roles_ops_team_member_id_fkey"
            columns: ["ops_team_member_id"]
            isOneToOne: false
            referencedRelation: "ops_team_members"
            referencedColumns: ["id"]
          },
        ]
      }
      workforce_tasks: {
        Row: {
          active_months: number[]
          assigned_role_id: string | null
          category: string | null
          created_at: string
          deadline_sensitivity: string | null
          department: string
          description: string | null
          estimated_hours_per_month: number
          id: string
          is_reassignable: boolean
          name: string
          notes: string | null
          ops_task_id: string | null
          priority: string
          recurrence_type: string
          skill_tags: string[] | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active_months?: number[]
          assigned_role_id?: string | null
          category?: string | null
          created_at?: string
          deadline_sensitivity?: string | null
          department?: string
          description?: string | null
          estimated_hours_per_month?: number
          id?: string
          is_reassignable?: boolean
          name: string
          notes?: string | null
          ops_task_id?: string | null
          priority?: string
          recurrence_type?: string
          skill_tags?: string[] | null
          updated_at?: string
        }
        Update: {
          active_months?: number[]
          assigned_role_id?: string | null
          category?: string | null
          created_at?: string
          deadline_sensitivity?: string | null
          department?: string
          description?: string | null
          estimated_hours_per_month?: number
          id?: string
          is_reassignable?: boolean
          name?: string
          notes?: string | null
          ops_task_id?: string | null
          priority?: string
          recurrence_type?: string
          skill_tags?: string[] | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "workforce_tasks_assigned_role_id_fkey"
            columns: ["assigned_role_id"]
            isOneToOne: false
            referencedRelation: "workforce_roles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      can_edit_facility: { Args: { _hub: string }; Returns: boolean }
      can_edit_facility_task: {
        Args: { _hub: string; _task_id: string }
        Returns: boolean
      }
      create_notification: {
        Args: {
          _link?: string
          _message: string
          _title: string
          _type?: string
          _user_id: string
        }
        Returns: string
      }
      has_fleet_access: { Args: { _user_id: string }; Returns: boolean }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      has_workforce_access: { Args: { _user_id: string }; Returns: boolean }
    }
    Enums: {
      app_role:
        | "admin"
        | "user"
        | "field_staff"
        | "opx"
        | "hub_admin"
        | "super_admin"
        | "tps"
        | "finance"
      broken_item_severity: "low" | "medium" | "high"
      broken_item_status: "open" | "in_maintenance" | "resolved"
      cycle_count_status: "submitted" | "validated" | "rejected"
      fleet_notice_status:
        | "new"
        | "needs_review"
        | "ready_to_assign"
        | "assigned"
        | "in_payment"
        | "paid"
        | "in_dispute"
        | "closed"
        | "exception"
        | "in_progress"
        | "email_sent"
        | "awaiting_payment"
        | "finance_verified"
      fleet_notice_type:
        | "speeding"
        | "parking"
        | "restricted_zone"
        | "toll_fine"
        | "unknown"
      incident_status: "submitted" | "in_review" | "closed"
      maintenance_status: "open" | "completed"
      ops_recurring_frequency:
        | "none"
        | "daily"
        | "weekly"
        | "biweekly"
        | "monthly"
        | "quarterly"
        | "annually"
      ops_task_category:
        | "trailer_management"
        | "facilities"
        | "trailer_overhaul"
        | "building_requests"
        | "build_trays"
        | "racking_unracking"
        | "spare_parts"
        | "interior_build"
        | "other"
      ops_task_priority: "low" | "medium" | "high" | "urgent"
      ops_task_status:
        | "new_request"
        | "triaged"
        | "planned"
        | "in_progress"
        | "blocked"
        | "waiting"
        | "done"
        | "cannot_complete"
        | "cancelled"
      supply_request_category: "kitchen_supplies" | "office_supplies" | "other"
      supply_request_priority: "low" | "medium" | "high"
      supply_request_status: "open" | "in_progress" | "closed"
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
      app_role: [
        "admin",
        "user",
        "field_staff",
        "opx",
        "hub_admin",
        "super_admin",
        "tps",
        "finance",
      ],
      broken_item_severity: ["low", "medium", "high"],
      broken_item_status: ["open", "in_maintenance", "resolved"],
      cycle_count_status: ["submitted", "validated", "rejected"],
      fleet_notice_status: [
        "new",
        "needs_review",
        "ready_to_assign",
        "assigned",
        "in_payment",
        "paid",
        "in_dispute",
        "closed",
        "exception",
        "in_progress",
        "email_sent",
        "awaiting_payment",
        "finance_verified",
      ],
      fleet_notice_type: [
        "speeding",
        "parking",
        "restricted_zone",
        "toll_fine",
        "unknown",
      ],
      incident_status: ["submitted", "in_review", "closed"],
      maintenance_status: ["open", "completed"],
      ops_recurring_frequency: [
        "none",
        "daily",
        "weekly",
        "biweekly",
        "monthly",
        "quarterly",
        "annually",
      ],
      ops_task_category: [
        "trailer_management",
        "facilities",
        "trailer_overhaul",
        "building_requests",
        "build_trays",
        "racking_unracking",
        "spare_parts",
        "interior_build",
        "other",
      ],
      ops_task_priority: ["low", "medium", "high", "urgent"],
      ops_task_status: [
        "new_request",
        "triaged",
        "planned",
        "in_progress",
        "blocked",
        "waiting",
        "done",
        "cannot_complete",
        "cancelled",
      ],
      supply_request_category: ["kitchen_supplies", "office_supplies", "other"],
      supply_request_priority: ["low", "medium", "high"],
      supply_request_status: ["open", "in_progress", "closed"],
    },
  },
} as const
