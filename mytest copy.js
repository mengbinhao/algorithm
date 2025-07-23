var isValid = function (word) {
	if (word.length < 3) return false
	let hasVowel = false
	let hasContent = false
	for (const c of word) {
		if (/[a-zA-Z]/.test(c)) {
			const ch = c.toLowerCase()
			if (ch === 'a' || ch === 'e' || ch === 'i' || ch === 'o' || ch === 'u') {
				hasVowel = true
			} else {
				hasContent = true
			}
		} else if (!/\d/.test(c)) {
			return false
		}
	}
	return hasVowel && hasContent
}
console.log(isValid('123a'))
