def num_unique_emails(emails: list[str]) -> int:
    seen = set()
    for email in emails:
        local, domain = email.split("@")
        seen.add((local.split("+")[0].replace(".", ""), domain))
    return len(seen)
