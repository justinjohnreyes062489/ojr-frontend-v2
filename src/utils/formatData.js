function formatData(data) {
  return data
    ?.map((item) => {
      console.log(data);
      return {
        ticket_no: item.id,
        full_name: `${item.user.first_name} ${item.user.last_name}`,
        division: item.user.division,
        request_type: item.request_type,
        request_subtype: item.request_subtype,
        description: item.subtype_description,
        status: item.status,
        remarks: item.remarks,
        difficulty: item.difficulty,
        assigned_to: item.assigned_to,
        rate: item.rate,
        file: item.post_files?.map((item) => `${item.post_file}`).join(","), // Join each file info with a newline
        date_created: item.date_created,
        date_deadline: item.date_deadline,
        date_assigned: item.date_assigned,
        date_completed: item.date_completed,
      };
    })
    .filter(Boolean); // Filter out null values (if any)
}
export default formatData;
