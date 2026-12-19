#include "sysinfo.h"

#include <stdio.h>
#include <string.h>

int read_linux_host_info(LinuxHostInfo *out) {
    if (!out) return -1;
    memset(out, 0, sizeof(*out));

    FILE *f = fopen("/proc/uptime", "r");
    if (f) {
        if (fscanf(f, "%lf", &out->uptime_seconds) != 1) {
            out->uptime_seconds = 0.0;
        }
        fclose(f);
    }

    f = fopen("/proc/loadavg", "r");
    if (f) {
        if (fscanf(f, "%lf", &out->load_1m) != 1) {
            out->load_1m = 0.0;
        }
        fclose(f);
    }

    f = fopen("/proc/meminfo", "r");
    if (f) {
        char line[256];
        while (fgets(line, sizeof(line), f)) {
            if (strncmp(line, "MemTotal:", 9) == 0) {
                sscanf(line + 9, "%ld", &out->mem_total_kb);
            } else if (strncmp(line, "MemAvailable:", 13) == 0) {
                sscanf(line + 13, "%ld", &out->mem_available_kb);
            }
        }
        fclose(f);
    }

    return 0;
}
