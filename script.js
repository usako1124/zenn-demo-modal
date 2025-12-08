const useModal = () => {
    /**
     * モーダルウィンドウを開くボタンのクリックイベントを設定する
     */
    const initClickModalOpenButton = () => {
      // ページ内のすべてのモーダルウィンドウを開くボタンを探す
      const btns = document.querySelectorAll('.js-modal-open-btn');
  
      // ボタンが見つからなかったら何もしない
      if (btns.length === 0) return;
  
      // 見つかったボタンそれぞれにクリックイベントを設定する
      btns.forEach((btn) => {
        btn.addEventListener('click', () => {
          // ボタンに設定されているモーダルウィンドウのIDを取得する
          const id = btn.getAttribute('data-id');
  
          // IDが設定されていなかったら何もしない
          if (id === null) return;
  
          // 指定されたIDのモーダルウィンドウを開く
          openModal(id);
        });
      });
  
      // モーダルウィンドウ閉じるボタンのクリックイベントを設定する
      initClickModalCloseButton();
    };
  
    /**
     * 指定されたIDのモーダルウィンドウを開く
     * @param id - 開くモーダルウィンドウのID
     */
    const openModal = (id) => {
      // IDでモーダルウィンドウ要素を取得する
      const dialog = document.getElementById(id);
  
      // モーダルウィンドウが見つからなかったら何もしない
      if (dialog === null) return;
  
      // モーダルウィンドウを表示する（ブラウザのネイティブ機能を使用）
      dialog.showModal();
    };
  
    /**
     * モーダルウィンドウ閉じるボタンのクリックイベントを設定する
     */
    const initClickModalCloseButton = () => {
      // ページ内のすべてのモーダルウィンドウ要素を探す
      const dialogs = document.querySelectorAll('.js-modal');
  
      // モーダルウィンドウが見つからなかったら何もしない
      if (dialogs.length === 0) return;
  
      // 見つかったモーダルウィンドウそれぞれにクリックイベントを設定する
      dialogs.forEach((dialog) => {
        dialog.addEventListener('click', (event) => {
          // クリックされたモーダルウィンドウのIDを取得する
          const id = dialog.getAttribute('id');
  
          // IDが設定されていなかったら何もしない
          if (id === null) return;
  
          // モーダルウィンドウを閉じる処理を実行する
          closeModal(id, event);
        });
      });
    };
  
    /**
     * 指定されたIDのモーダルウィンドウを閉じる
     * @param id - 閉じるモーダルウィンドウのID
     * @param event - クリックイベント
     */
    const closeModal = (id, event) => {
      // クリックされた要素を取得する
      const target = event.target;
      // フォームの外側（背景部分）をクリックしたかどうかを判定する
      const isClickOutsideForm = target && !target.closest('.js-modal-form');
  
      // フォームの外側をクリックした場合のみ、モーダルウィンドウを閉じる
      // （フォーム内をクリックした場合は閉じない）
      if (isClickOutsideForm) {
        // IDでモーダルウィンドウ要素を取得する
        const dialog = document.getElementById(id);
  
        // モーダルウィンドウが見つからなかったら何もしない
        if (dialog === null) return;
  
        // モーダルウィンドウを閉じる
        dialog.close();
      }
    };
  
    // 外部から使える関数を返す
    return {
      initClickModalOpenButton,
    };
  };
  