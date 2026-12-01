import subprocess

def start_tshark():
    cmd = [
        "tshark",
        "-i", "enp0s3",
        "-T", "fields",
        "-e", "ip.src",
        "-e", "ip.dst",
        "-e", "tcp.port"
    ]

    process = subprocess.Popen(
        cmd,
        stdout=subprocess.PIPE,
        stderr=subprocess.DEVNULL,
        text=True
    )

    for line in process.stdout:
        parts = line.strip().split()

        if len(parts) >= 3:
            yield {
                "src": parts[0],
                "dst": parts[1],
                "port": parts[2]
            }