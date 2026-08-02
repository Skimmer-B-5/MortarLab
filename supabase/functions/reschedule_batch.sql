create or replace function reschedule_batch(
    p_cast_id bigint,
    p_new_cast_date date
)
returns void
language plpgsql
as
$$
declare
    v_old_date date;
    v_difference integer;
begin

    select cast_date
    into v_old_date
    from casts
    where id = p_cast_id;

    if v_old_date is null then
        raise exception 'Batch not found';
    end if;

    v_difference :=
        p_new_cast_date - v_old_date;

    update casts
    set cast_date = p_new_cast_date
    where id = p_cast_id;

    update events
    set event_date =
        event_date + v_difference
    where cast_id = p_cast_id;

end;
$$;