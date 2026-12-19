#ifndef SYSINFO_H
#define SYSINFO_H

#ifdef __cplusplus
extern "C" {
#endif

typedef struct {
    double uptime_seconds;
    double load_1m;
    long mem_total_kb;
    long mem_available_kb;
} LinuxHostInfo;

int read_linux_host_info(LinuxHostInfo *out);

#ifdef __cplusplus
}
#endif

#endif
