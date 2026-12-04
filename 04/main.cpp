#include <fstream>
#include <iostream>
#include <string>
#include <vector>
#include <cassert>

// True if an instruction list of `length` colors can produce `barcode`.
bool fits(const std::string& barcode, size_t length) {
    std::string slots(length, '?');
    for (auto i = 0uz; i < barcode.size(); ++i) {
        const char color = barcode[i];
        if (color == '?') continue;
        char& slot = slots[i % length];
        if (slot == '?') {
            slot = color;
        } else if (slot != color) {
            return false;
        }
    }
    return true;
}

// Fewest printer instructions that reproduce `barcode`. '?' matches any color.
int minInstructions(const std::string& barcode) {
    for (auto length = 1uz; length < barcode.size(); ++length) {
        if (fits(barcode, length)) return static_cast<int>(length);
    }
    return static_cast<int>(barcode.size());
}

// ./main            -> input_test.txt, checks each line against the puzzle text
// ./main input.txt  -> prints the total only
int main(int argc, char** argv) {
    assert(fits("rgbrgbrgbr", 3));
    assert(!fits("?rv", 1));
    assert(fits("?rv", 2));
    assert(!fits("o??v???y", 4));
    assert(fits("o??v???y", 5));

    const bool isTest = argc < 2;
    const std::string path = isTest ? "input_test.txt" : argv[1];
    const std::vector<int> expected = {3, 2, 5, 4, 1, 1};

    std::ifstream file(path);
    if (!file) {
        std::cerr << "cannot open " << path << '\n';
        return 1;
    }

    long total = 0;
    bool allPassed = true;
    size_t index = 0;
    std::string giantBarcode;
    std::string line;
    while (std::getline(file, line)) {
        giantBarcode += line;
        if (line.empty()) continue;
        const int result = minInstructions(line);
        total += result;
        if (isTest && index < expected.size()) {
            const bool passed = result == expected[index];
            allPassed = allPassed && passed;
            std::cout << (passed ? "✅ " : "🚨 ") << line << " -> " << result
                      << " (expected " << expected[index] << ")\n";
        }
        ++index;
    }

    std::cout << "task1: total: " << total << '\n';

    int task2 = minInstructions(giantBarcode);
    std::cout << "task2: total: " << task2 << '\n';

    return allPassed ? 0 : 1;
}
