async function createReport(title, description) {
  try {
    const res = await fetch("/api/reports", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ title, description }),
    });

    // safer JSON parsing
    let data = {};
    try {
      data = await res.json();
    } catch {
      data = { error: "Invalid server response" };
    }

    if (!res.ok) {
      setMessage(data.error || "Failed to create report");
    } else {
      setMessage(data.message);
      setTitle("");
      setDescription("");
      if (onSuccess) onSuccess();
    }
  } catch (err) {
    console.error(err);
    setMessage("Server error. Try again.");
  }
}
