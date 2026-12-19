#include "sysinfo.h"

#include <algorithm>
#include <filesystem>
#include <iomanip>
#include <iostream>
#include <map>
#include <string>
#include <vector>

namespace fs = std::filesystem;

static std::string format_uptime(double seconds) {
    long total = static_cast<long>(seconds);
    long hours = total / 3600;
    long mins = (total % 3600) / 60;
    return std::to_string(hours) + "h " + std::to_string(mins) + "m";
}

int main(int argc, char *argv[]) {
    fs::path target = (argc > 1) ? fs::path(argv[1]) : fs::current_path();

    LinuxHostInfo host{};
    read_linux_host_info(&host);

    double total_mb = host.mem_total_kb / 1024.0;
    double used_mb = (host.mem_total_kb - host.mem_available_kb) / 1024.0;

    std::cout << "sys-scan (C + C++ / Linux)\n";
    std::cout << "--------------------------\n";
    std::cout << "uptime   : " << format_uptime(host.uptime_seconds) << "\n";
    std::cout << "load 1m  : " << std::fixed << std::setprecision(2) << host.load_1m << "\n";
    std::cout << "memory   : " << std::setprecision(0) << used_mb << " MB / " << total_mb << " MB\n\n";

    if (!fs::exists(target) || !fs::is_directory(target)) {
        std::cerr << "error: directorio inválido: " << target << "\n";
        return 1;
    }

    std::size_t file_count = 0;
    std::uintmax_t total_bytes = 0;
    std::map<std::string, std::size_t> by_ext;

    std::error_code ec;
    for (auto it = fs::recursive_directory_iterator(
             target, fs::directory_options::skip_permission_denied, ec);
         it != fs::recursive_directory_iterator();
         it.increment(ec)) {
        if (ec) continue;
        if (it->is_directory(ec) && it->path().filename() == ".git") {
            it.disable_recursion_pending();
            continue;
        }
        if (it->is_regular_file(ec)) {
            ++file_count;
            total_bytes += it->file_size(ec);
            std::string ext = it->path().extension().string();
            if (ext.empty()) ext = "(sin ext)";
            by_ext[ext]++;
        }
    }

    std::vector<std::pair<std::string, std::size_t>> ranked(by_ext.begin(), by_ext.end());
    std::sort(ranked.begin(), ranked.end(), [](const auto &a, const auto &b) {
        return a.second > b.second;
    });

    std::cout << "scan     : " << target.string() << "\n";
    std::cout << "files    : " << file_count << " (" << (total_bytes / 1024) << " KB)\n";
    std::cout << "top ext  : ";
    const std::size_t limit = std::min<std::size_t>(ranked.size(), 5);
    for (std::size_t i = 0; i < limit; ++i) {
        if (i > 0) std::cout << ", ";
        std::cout << ranked[i].first << " (" << ranked[i].second << ")";
    }
    std::cout << "\n";
    return 0;
}
