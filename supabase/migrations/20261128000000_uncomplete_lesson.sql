-- Lets the frontend's "Mark as Complete" toggle undo a completion.
-- completed_at is intentionally kept (it records the FIRST completion), so
-- completing the lesson again does not award XP a second time.
create or replace function public.uncomplete_lesson(
  p_module_id text,
  p_lesson_id text
)
returns public.lesson_progress
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := private.require_uid();
  v_row public.lesson_progress;
begin
  perform private.assert_valid_id(p_module_id, 'module_id');
  perform private.assert_valid_id(p_lesson_id, 'lesson_id');

  update public.lesson_progress
     set status = 'in_progress',
         progress_percent = 0,
         last_accessed_at = now()
   where user_id = v_uid and module_id = p_module_id and lesson_id = p_lesson_id
  returning * into v_row;

  return v_row;  -- null if the lesson was never started
end;
$$;

revoke execute on function public.uncomplete_lesson(text, text) from public, anon;
grant execute on function public.uncomplete_lesson(text, text) to authenticated;
