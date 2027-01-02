def unique_email_groups(emails: list[str]) -> int:
    groups = set()
    for email in emails:
        local, domain = email.lower().split("@")
        groups.add((local.split("+")[0].replace(".", ""), domain))
    return len(groups)
