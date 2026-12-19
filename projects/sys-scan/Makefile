CC      := gcc
CXX     := g++
CFLAGS  := -std=c11 -Wall -Wextra -O2
CXXFLAGS := -std=c++17 -Wall -Wextra -O2
TARGET  := sys-scan

.PHONY: all run clean

all: $(TARGET)

sysinfo.o: src/sysinfo.c src/sysinfo.h
	$(CC) $(CFLAGS) -c src/sysinfo.c -o sysinfo.o

main.o: src/main.cpp src/sysinfo.h
	$(CXX) $(CXXFLAGS) -c src/main.cpp -o main.o

$(TARGET): sysinfo.o main.o
	$(CXX) $(CXXFLAGS) sysinfo.o main.o -o $(TARGET)

run: $(TARGET)
	./$(TARGET) .

clean:
	rm -f sysinfo.o main.o $(TARGET)
