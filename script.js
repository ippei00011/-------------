class JapaneseSoccerTracker {
    constructor() {
        this.apiKey = 'YOUR_API_KEY_HERE'; // Football-Data.org APIキーを設定してください
        this.baseUrl = 'https://api.football-data.org/v4';
        this.notificationsEnabled = false;
        this.goals = [];
        this.matches = [];
        this.japanesePlayersList = this.getJapanesePlayers();
        this.updateInterval = null;
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadInitialData();
        this.startAutoUpdate();
        this.displayJapanesePlayers();
    }

    setupEventListeners() {
        document.getElementById('toggleNotifications').addEventListener('click', () => {
            this.toggleNotifications();
        });

        document.getElementById('refreshData').addEventListener('click', () => {
            this.refreshData();
        });
    }

    getJapanesePlayers() {
        // ヨーロッパ主要リーグで活躍する日本人選手のリスト
        return [
            { name: '久保建英', team: 'レアル・ソシエダ', league: 'ラ・リーガ', id: 'kubo' },
            { name: '三笘薫', team: 'ブライトン', league: 'プレミアリーグ', id: 'mitoma' },
            { name: '鎌田大地', team: 'ラツィオ', league: 'セリエA', id: 'kamada' },
            { name: '遠藤航', team: 'リヴァプール', league: 'プレミアリーグ', id: 'endo' },
            { name: '冨安健洋', team: 'アーセナル', league: 'プレミアリーグ', id: 'tomiyasu' },
            { name: '吉田麻也', team: 'フルハム', league: 'プレミアリーグ', id: 'yoshida' },
            { name: '南野拓実', team: 'ASモナコ', league: 'リーグ・アン', id: 'minamino' },
            { name: '浅野拓磨', team: 'ボーフム', league: 'ブンデスリーガ', id: 'asano' },
            { name: '伊東純也', team: 'スタッド・ランス', league: 'リーグ・アン', id: 'ito' },
            { name: '古橋亨梧', team: 'セルティック', league: 'スコティッシュ・プレミアシップ', id: 'furuhashi' }
        ];
    }

    async loadInitialData() {
        this.showLoading();
        
        try {
            // デモデータを使用（実際のAPIが利用できない場合）
            await this.loadDemoData();
        } catch (error) {
            console.error('データの読み込みに失敗しました:', error);
            this.showError('データの読み込みに失敗しました');
        }
    }

    async loadDemoData() {
        // デモ用のサンプルデータ
        this.matches = [
            {
                id: 1,
                homeTeam: 'ブライトン',
                awayTeam: 'チェルシー',
                homeScore: 2,
                awayScore: 1,
                status: '進行中',
                minute: 78,
                japanesePlayersInvolved: ['三笘薫']
            },
            {
                id: 2,
                homeTeam: 'レアル・ソシエダ',
                awayTeam: 'バルセロナ',
                homeScore: 1,
                awayScore: 0,
                status: '進行中',
                minute: 65,
                japanesePlayersInvolved: ['久保建英']
            },
            {
                id: 3,
                homeTeam: 'リヴァプール',
                awayTeam: 'マンチェスター・シティ',
                homeScore: 0,
                awayScore: 0,
                status: '進行中',
                minute: 34,
                japanesePlayersInvolved: ['遠藤航']
            }
        ];

        // サンプル得点データ
        this.goals = [
            {
                id: 1,
                player: '三笘薫',
                team: 'ブライトン',
                opponent: 'チェルシー',
                minute: 23,
                timestamp: new Date(Date.now() - 30 * 60000), // 30分前
                league: 'プレミアリーグ'
            },
            {
                id: 2,
                player: '久保建英',
                team: 'レアル・ソシエダ',
                opponent: 'バルセロナ',
                minute: 45,
                timestamp: new Date(Date.now() - 15 * 60000), // 15分前
                league: 'ラ・リーガ'
            }
        ];

        this.updateDisplay();
    }

    updateDisplay() {
        this.updateStats();
        this.displayMatches();
        this.displayGoals();
        this.hideLoading();
    }

    updateStats() {
        const today = new Date();
        const todayGoals = this.goals.filter(goal => 
            goal.timestamp.toDateString() === today.toDateString()
        );

        document.getElementById('totalGoals').textContent = todayGoals.length;
        document.getElementById('activeMatches').textContent = this.matches.filter(m => m.status === '進行中').length;
        
        const activeJapanesePlayers = new Set();
        this.matches.forEach(match => {
            if (match.status === '進行中') {
                match.japanesePlayersInvolved.forEach(player => activeJapanesePlayers.add(player));
            }
        });
        document.getElementById('japanesePlayersActive').textContent = activeJapanesePlayers.size;
    }

    displayMatches() {
        const container = document.getElementById('matchesContainer');
        
        if (this.matches.length === 0) {
            container.innerHTML = '<div class="no-goals"><i class="fas fa-clock"></i><p>現在進行中の試合はありません</p></div>';
            return;
        }

        container.innerHTML = this.matches.map(match => `
            <div class="match-card">
                <div class="match-header">
                    <div class="match-teams">${match.homeTeam} vs ${match.awayTeam}</div>
                    <div class="match-status">${match.status} ${match.minute ? `${match.minute}'` : ''}</div>
                </div>
                <div class="match-score">${match.homeScore} - ${match.awayScore}</div>
                <div class="japanese-players">
                    ${match.japanesePlayersInvolved.map(player => 
                        `<span class="player-tag">${player}</span>`
                    ).join('')}
                </div>
            </div>
        `).join('');
    }

    displayGoals() {
        const container = document.getElementById('goalsContainer');
        
        if (this.goals.length === 0) {
            container.innerHTML = '<div class="no-goals"><i class="fas fa-clock"></i><p>まだ得点がありません</p></div>';
            return;
        }

        const sortedGoals = this.goals.sort((a, b) => b.timestamp - a.timestamp);
        
        container.innerHTML = sortedGoals.map(goal => `
            <div class="goal-card">
                <div class="goal-header">
                    <div class="goal-player">⚽ ${goal.player}</div>
                    <div class="goal-time">${goal.minute}'</div>
                </div>
                <div class="goal-match">${goal.team} vs ${goal.opponent}</div>
                <div class="goal-league">${goal.league}</div>
                <div class="goal-timestamp">${this.formatTime(goal.timestamp)}</div>
            </div>
        `).join('');
    }

    displayJapanesePlayers() {
        const container = document.getElementById('playersContainer');
        
        container.innerHTML = `
            <div class="players-grid">
                ${this.japanesePlayersList.map(player => {
                    const isActive = this.matches.some(match => 
                        match.status === '進行中' && match.japanesePlayersInvolved.includes(player.name)
                    );
                    
                    return `
                        <div class="player-card ${isActive ? 'active' : ''}">
                            <div class="player-name">${player.name}</div>
                            <div class="player-team">${player.team}</div>
                            <div class="player-league">${player.league}</div>
                            ${isActive ? '<div style="color: #27ae60; font-size: 0.8rem; margin-top: 5px;"><i class="fas fa-circle"></i> 出場中</div>' : ''}
                        </div>
                    `;
                }).join('')}
            </div>
        `;
    }

    async toggleNotifications() {
        const button = document.getElementById('toggleNotifications');
        
        if (!this.notificationsEnabled) {
            if ('Notification' in window) {
                const permission = await Notification.requestPermission();
                if (permission === 'granted') {
                    this.notificationsEnabled = true;
                    button.innerHTML = '<i class="fas fa-bell-slash"></i> 通知を無効にする';
                    button.classList.remove('btn-primary');
                    button.classList.add('btn-secondary');
                    this.showToast('通知が有効になりました', '日本人選手の得点をお知らせします');
                } else {
                    this.showToast('通知の許可が必要です', 'ブラウザの設定で通知を許可してください');
                }
            } else {
                this.showToast('通知がサポートされていません', 'このブラウザでは通知機能を使用できません');
            }
        } else {
            this.notificationsEnabled = false;
            button.innerHTML = '<i class="fas fa-bell"></i> 通知を有効にする';
            button.classList.remove('btn-secondary');
            button.classList.add('btn-primary');
            this.showToast('通知が無効になりました', '');
        }
    }

    showToast(title, message) {
        const toast = document.getElementById('notificationToast');
        const titleElement = document.getElementById('toastTitle');
        const messageElement = document.getElementById('toastMessage');
        
        titleElement.textContent = title;
        messageElement.textContent = message;
        
        toast.classList.add('show');
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 4000);
    }

    showNotification(goal) {
        if (this.notificationsEnabled && 'Notification' in window && Notification.permission === 'granted') {
            const notification = new Notification(`⚽ ${goal.player} がゴール！`, {
                body: `${goal.team} vs ${goal.opponent} (${goal.minute}分)`,
                icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path fill="%23e74c3c" d="M177.1 228.6L207.9 320h96.5l29.62-91.38L256 172.1L177.1 228.6zM255.1 0C114.6 0 .0001 114.6 .0001 256S114.6 512 256 512s255.1-114.6 255.1-255.1S397.4 0 255.1 0zM416.6 360.9l-85.4-1.297l-25.15-19.69l-1.48-22.77l23.15-17.23l-7.416-20.74l-27.22 1.86l-16.29-24.38l2.593-22.84l20.74-16.43l-10.37-19.84l-26.22 5.56l-22.46-16.73l-4.815-22.77l17.23-20.74L235.6 194.7l-23.7 10.37l-24.38-10.37l-10.37-23.7l12.96-24.53l-19.84-10.37l-20.74 17.23l-22.77-4.815l-16.73-22.46l5.56-26.22l-19.84-10.37l-16.43 20.74l-22.84 2.593l-24.38-16.29l1.86-27.22L92.44 78.41l-17.23 23.15l-22.77-1.48l-19.69-25.15L31.08 95.4l-1.297 85.4l14.82 83.62l22.84 2.593l16.29 24.38l-1.86 27.22l20.74 7.416l17.23-23.15l22.77 1.48l19.69 25.15l1.297 85.4l83.62-14.82l2.593-22.84l24.38-16.29l27.22 1.86l7.416-20.74l-23.15-17.23l1.48-22.77l25.15-19.69l85.4 1.297L416.6 360.9z"/></svg>',
                tag: `goal-${goal.id}`
            });
            
            setTimeout(() => notification.close(), 5000);
        }
    }

    async refreshData() {
        const button = document.getElementById('refreshData');
        const icon = button.querySelector('i');
        
        icon.classList.add('fa-spin');
        button.disabled = true;
        
        try {
            // 実際のAPIからデータを取得する場合はここで実装
            await this.simulateNewGoal(); // デモ用
            this.updateDisplay();
            this.showToast('データを更新しました', '最新の情報を取得しました');
        } catch (error) {
            console.error('データの更新に失敗しました:', error);
            this.showToast('更新に失敗しました', 'しばらく時間をおいて再試行してください');
        } finally {
            icon.classList.remove('fa-spin');
            button.disabled = false;
        }
    }

    async simulateNewGoal() {
        // デモ用：ランダムに新しい得点を生成
        if (Math.random() > 0.7) {
            const randomPlayer = this.japanesePlayersList[Math.floor(Math.random() * this.japanesePlayersList.length)];
            const newGoal = {
                id: this.goals.length + 1,
                player: randomPlayer.name,
                team: randomPlayer.team,
                opponent: 'サンプル相手チーム',
                minute: Math.floor(Math.random() * 90) + 1,
                timestamp: new Date(),
                league: randomPlayer.league
            };
            
            this.goals.unshift(newGoal);
            this.showNotification(newGoal);
            this.showToast(`⚽ ${newGoal.player} がゴール！`, `${newGoal.team} vs ${newGoal.opponent}`);
        }
    }

    startAutoUpdate() {
        // 30秒ごとに自動更新
        this.updateInterval = setInterval(() => {
            this.refreshData();
        }, 30000);
    }

    stopAutoUpdate() {
        if (this.updateInterval) {
            clearInterval(this.updateInterval);
            this.updateInterval = null;
        }
    }

    showLoading() {
        const containers = ['matchesContainer', 'goalsContainer'];
        containers.forEach(containerId => {
            const container = document.getElementById(containerId);
            container.innerHTML = '<div class="loading"><i class="fas fa-spinner fa-spin"></i><p>データを読み込み中...</p></div>';
        });
    }

    hideLoading() {
        // ローディング表示を非表示にする（updateDisplayで上書きされる）
    }

    showError(message) {
        const containers = ['matchesContainer', 'goalsContainer'];
        containers.forEach(containerId => {
            const container = document.getElementById(containerId);
            container.innerHTML = `<div class="no-goals"><i class="fas fa-exclamation-triangle"></i><p>${message}</p></div>`;
        });
    }

    formatTime(timestamp) {
        const now = new Date();
        const diff = now - timestamp;
        const minutes = Math.floor(diff / 60000);
        
        if (minutes < 1) return 'たった今';
        if (minutes < 60) return `${minutes}分前`;
        
        const hours = Math.floor(minutes / 60);
        if (hours < 24) return `${hours}時間前`;
        
        return timestamp.toLocaleDateString('ja-JP');
    }
}

// アプリケーションの初期化
document.addEventListener('DOMContentLoaded', () => {
    new JapaneseSoccerTracker();
});

// サービスワーカーの登録（オフライン対応）
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('ServiceWorker registration successful');
            })
            .catch(error => {
                console.log('ServiceWorker registration failed');
            });
    });
}
